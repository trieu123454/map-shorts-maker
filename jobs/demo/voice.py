"""Read one short Vietnamese line with an authorized reference recording."""
import argparse
from pathlib import Path

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", type=Path)
    parser.add_argument("line")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    if not args.reference.is_file():
        parser.error("Missing reference audio")
    if args.output.exists() or args.output.suffix.lower() != ".wav":
        parser.error("Choose a new .wav output path")
    from vieneu import Vieneu
    model = Vieneu(mode="v3turbo", device="cpu", backend="onnx",
                   precision="fp32", threads=4)
    result = model.infer(args.line, ref_audio=str(args.reference),
                         denoise=False, use_ref_codes=True, temperature=.62,
                         top_p=.89, max_new_frames=345)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    model.save(result, str(args.output))

if __name__ == "__main__":
    main()
