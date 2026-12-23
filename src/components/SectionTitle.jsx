// Section titles carry the HUD's "//" mark, the way ipAudiophile marks its own.
export default function SectionTitle({ id, children }) {
  return (
    <h2 className="h2" id={id}>
      <span className="h2__slash" aria-hidden="true">
        //
      </span>
      {children}
    </h2>
  )
}
