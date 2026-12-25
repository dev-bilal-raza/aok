const spots = [[3, 14, 16], [9, 93, 22], [31, 7, 12], [46, 90, 18], [54, 12, 22], [63, 78, 12], [95, 9, 26], [97, 88, 16]];

/** The scattered diamonds from the institute's flyers. */
export function Diamonds() {
  return (
    <div className="diamonds" aria-hidden="true">
      {spots.map(([left, top, size]) => <i key={left} style={{ left: `${left}%`, top: `${top}%`, width: size, height: size }} />)}
    </div>
  );
}
