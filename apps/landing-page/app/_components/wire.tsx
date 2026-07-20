/*
 * WI field wire — the slim editorial ticker between the hero and the
 * service spine.
 *
 * This section keeps the premium moving-band feeling from the scaffold,
 * but swaps the old GitHub contributor language for WI-specific operating
 * surfaces. It stays decorative, readable, and brand-safe.
 */

type City = { name: string; coord: string };

type Surface = { handle: string; role: string; href: string };

const SURFACES: ReadonlyArray<Surface> = [
  { handle: 'intake', role: 'mapping', href: '#offer' },
  { handle: 'approval', role: 'review', href: '#proof' },
  { handle: 'handoff', role: 'workflow', href: '#workflow' },
  { handle: 'monitoring', role: 'operate', href: '#workflow' },
  { handle: 'audit', role: 'control', href: '#proof' },
  { handle: 'governance', role: 'guard', href: '#contact' },
  { handle: 'you', role: 'be next', href: '#contact' },
];

const ext = {
  target: '_self',
} as const;

export function Wire({ cities }: { cities: ReadonlyArray<City> }) {
  const cityTrack = [...cities, ...cities];
  const surfaceTrack = [...SURFACES, ...SURFACES];

  return (
    <section
      className='wire'
      data-od-id='wire'
      aria-label='WI field wire — cities and workflow surfaces'
    >
      <div className='container wire-inner'>
        <div className='wire-left'>
          <span className='wire-mark' aria-hidden='true'>
            <span className='wire-pulse' />
          </span>
          <span className='wire-title'>
            <b>From the field</b>
            <span>
              WI · {cities.length} cities · <span>{SURFACES.length - 1}</span> workflow surfaces
            </span>
          </span>
        </div>
        <div className='wire-rows'>
          <div className='wire-row'>
            <div className='marquee-track' aria-hidden='true'>
              {cityTrack.map((c, i) => (
                <span className='wire-item' key={`city-${i}`}>
                  <span className='wire-dot'>·</span>
                  <span className='wire-coord'>{c.coord}</span>
                  <span className='wire-name'>{c.name}</span>
                </span>
              ))}
            </div>
          </div>
          <div className='wire-row reverse'>
            <div className='marquee-track' aria-hidden='true'>
              {surfaceTrack.map((s, i) => (
                <a
                  className='wire-item is-link'
                  key={`surface-${i}-${s.handle}`}
                  href={s.href}
                  aria-label={`Open ${s.handle} surface`}
                  {...ext}
                >
                  <span className='wire-dot'>·</span>
                  <span className='wire-handle'>@{s.handle}</span>
                  <span className='wire-role'>{s.role}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
