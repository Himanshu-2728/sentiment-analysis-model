import ConfidenceCard from "./confidenceCard"

export default function ConfidenceScore({negative , neutral , positive}){
    return <div className="">
        <ConfidenceCard label={"Negative"} score={negative} />
        <ConfidenceCard label={"Neutral"} score={neutral} />
        <ConfidenceCard label={"Positive"} score={positive} />
    </div>

}