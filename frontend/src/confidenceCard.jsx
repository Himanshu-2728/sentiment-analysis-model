export default function ConfidenceCard({ label, score }) {
    const raw = Number(score) || 0;
    const percent = raw <= 1 ? Math.round(raw * 100) : Math.round(raw);

    return (
        <div className="my-4 w-[40%] m-auto text-left">
            <p className="text-neutral-300 font-medium mb-2">{label}</p>
            <progress className="w-full" value={percent} max={100}>{percent}%</progress>
            <div className="text-neutral-400 text-sm mt-1">{percent}%</div>
        </div>
    );
}