import styles from "./PhishingCourse.module.css";

export default function InspectableLink({
  id,
  text,
  destination,
  expanded,
  onToggle,
}: {
  id: string;
  text: string;
  destination: string;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <span title={destination} className={styles.emailLink}>
        {text}
      </span>
      <button
        type="button"
        className={styles.inspectDestination}
        aria-expanded={expanded}
        aria-controls={`destination-${id}`}
        onClick={onToggle}
      >
        {expanded ? "Piilota linkin osoite" : "Näytä linkin osoite"}
      </button>
      <span id={`destination-${id}`} hidden={!expanded}>
        Osoite: {destination}
      </span>
    </>
  );
}
