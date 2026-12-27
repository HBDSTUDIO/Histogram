import AppKit
import AVFoundation

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let output = URL(fileURLWithPath: CommandLine.arguments[2])
let generator = AVAssetImageGenerator(asset: AVURLAsset(url: input))
generator.appliesPreferredTrackTransform = true
generator.maximumSize = CGSize(width: 1600, height: 1600)
generator.requestedTimeToleranceBefore = .zero
generator.requestedTimeToleranceAfter = .zero

let (image, _) = try await generator.image(at: .zero)
let bitmap = NSBitmapImageRep(cgImage: image)
guard let jpeg = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.95]) else {
    throw CocoaError(.fileWriteUnknown)
}
try jpeg.write(to: output)
