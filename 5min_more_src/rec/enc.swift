// usage: enc <framesDir> <index.txt (file<TAB>seconds)> <out.mp4> <totalSeconds>
import AVFoundation
import AppKit
let a = CommandLine.arguments
let dir = a[1], idx = try! String(contentsOfFile: a[2], encoding: .utf8), out = URL(fileURLWithPath: a[3]), total = Double(a[4])!
var rows: [(String, Double)] = idx.split(separator: "\n").map { let p = $0.split(separator: "\t"); return (String(p[0]), Double(p[1])!) }
rows = rows.filter { $0.1 <= total }
try? FileManager.default.removeItem(at: out)
func cg(_ f: String) -> CGImage { let im = NSImage(contentsOfFile: dir + "/" + f)!; var r = CGRect(origin: .zero, size: im.size); return im.cgImage(forProposedRect: &r, context: nil, hints: nil)! }
let first = cg(rows[0].0), W = first.width, H = first.height
let w = try! AVAssetWriter(outputURL: out, fileType: .mp4)
let inp = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: W, AVVideoHeightKey: H,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: 4_000_000, AVVideoMaxKeyFrameIntervalKey: 60]])
inp.expectsMediaDataInRealTime = false
let ad = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: inp, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32ARGB, kCVPixelBufferWidthKey as String: W, kCVPixelBufferHeightKey as String: H])
w.add(inp); w.startWriting(); w.startSession(atSourceTime: .zero)
// resample to constant 30fps: for each output tick use latest frame at or before t
let fps = 30.0; var j = 0; var last: CVPixelBuffer? = nil; var lastJ = -1
let n = Int(total * fps)
for k in 0..<n {
  let t = Double(k) / fps
  while j + 1 < rows.count && rows[j + 1].1 <= t { j += 1 }
  if j != lastJ || last == nil {
    var pb: CVPixelBuffer?; CVPixelBufferPoolCreatePixelBuffer(nil, ad.pixelBufferPool!, &pb)
    CVPixelBufferLockBaseAddress(pb!, [])
    let ctx = CGContext(data: CVPixelBufferGetBaseAddress(pb!), width: W, height: H, bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(pb!), space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue)!
    ctx.draw(cg(rows[j].0), in: CGRect(x: 0, y: 0, width: W, height: H))
    CVPixelBufferUnlockBaseAddress(pb!, []); last = pb; lastJ = j
  }
  while !inp.isReadyForMoreMediaData { usleep(2000) }
  ad.append(last!, withPresentationTime: CMTime(value: CMTimeValue(k), timescale: 30))
}
inp.markAsFinished(); let sem = DispatchSemaphore(value: 0); w.finishWriting { sem.signal() }; sem.wait()
print("done", w.status.rawValue, w.error as Any, n)
