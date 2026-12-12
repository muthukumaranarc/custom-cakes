function shadeHex(hex, amount) {
  const clean = hex.replace('#', '')
  const num = parseInt(clean, 16)
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount))
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount))
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

const spongeColors = {
  'Vanilla bean': '#F3E3C3',
  Chocolate: '#5A3828',
  'Red velvet': '#9B2D35',
  Butterscotch: '#D99E5B',
  Strawberry: '#E99CA4',
  'Lemon zest': '#F4DF8F',
  Pistachio: '#A9C495',
  Coffee: '#7A5640',
}

export default function CakePreviewVisual({
  shape,
  sizeLabel,
  flavor,
  frosting,
  color,
  selectedToppings,
  message,
}) {
  const baseColor = color?.value || '#EBCDC8'
  const darkerColor = shadeHex(baseColor, -18)
  const lighterColor = shadeHex(baseColor, 14)
  const spongeHex = spongeColors[flavor] || '#F3E3C3'

  const isTwoTier = sizeLabel === '2 kg'
  const isNaked = frosting === 'Naked cake'
  const hasDrip = frosting === 'Ganache drip'
  const hasRosettes = frosting === 'Buttercream' || frosting === 'Whipped cream'
  const isFondant = frosting === 'Fondant'

  const hasFruits = selectedToppings.includes('Fresh fruits')
  const hasFlowers = selectedToppings.includes('Edible flowers')
  const hasMacarons = selectedToppings.includes('Macarons')
  const hasGold = selectedToppings.includes('Gold leaf')
  const hasPearls = selectedToppings.includes('Pearls')
  const hasTopper = selectedToppings.includes('Custom topper')
  const hasCandles = selectedToppings.includes('Candles')
  const hasChoco = selectedToppings.includes('Chocolate drizzle') || selectedToppings.includes('Choco shards')

  const cakeWidth = shape === 'Rectangle' ? 196 : shape === 'Square' ? 168 : 172
  const cakeX = 160 - cakeWidth / 2
  const tierHeight = sizeLabel === '0.5 kg' ? 68 : sizeLabel === '1 kg' ? 84 : 94

  return (
    <div className="relative overflow-hidden rounded-[16px] border border-line bg-gradient-to-b from-linen/90 via-ivory to-white p-4">
      <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] uppercase text-muted">
        <span>Live Atelier Preview</span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] text-ink shadow-soft">
          {shape} · {sizeLabel}
        </span>
      </div>

      <svg
        viewBox="0 0 320 250"
        className="mx-auto mt-2 h-[220px] w-full max-w-[320px]"
        role="img"
        aria-label={`Preview of ${shape} ${sizeLabel} ${flavor} cake in ${color?.name || 'blush'} ${frosting}`}
      >
        <defs>
          <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6DFD6" />
            <stop offset="50%" stopColor="#F9F6F1" />
            <stop offset="100%" stopColor="#DDD5CA" />
          </linearGradient>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={darkerColor} />
            <stop offset="45%" stopColor={baseColor} />
            <stop offset="100%" stopColor={darkerColor} />
          </linearGradient>
        </defs>

        {/* Soft Studio Shadow */}
        <ellipse cx="160" cy="232" rx="92" ry="10" fill="rgba(30,25,22,0.08)" />

        {/* Marble Cake Stand */}
        <path d="M138 198 h44 l8 28 h-60 z" fill="url(#standGrad)" stroke="#D8CEC2" strokeWidth="1" />
        <ellipse cx="160" cy="227" rx="46" ry="7" fill="#EFE9E0" stroke="#D8CEC2" strokeWidth="1" />
        <ellipse cx="160" cy="197" rx="112" ry="14" fill="#FAF7F2" stroke="#D8CEC2" strokeWidth="1.2" />

        {/* Bottom Tier */}
        <g>
          {shape === 'Heart' ? (
            <path
              d={`M160 198 C96 176 74 136 86 108 C96 86 130 86 160 112 C190 86 224 86 234 108 C246 136 224 176 160 198 Z`}
              fill={isNaked ? spongeHex : 'url(#bodyGrad)'}
              stroke={darkerColor}
              strokeWidth="1.2"
            />
          ) : (
            <>
              <rect
                x={cakeX}
                y={195 - tierHeight}
                width={cakeWidth}
                height={tierHeight}
                rx={shape === 'Round' ? 14 : 6}
                fill={isNaked ? spongeHex : 'url(#bodyGrad)'}
              />
              {isNaked && (
                <>
                  <rect x={cakeX} y={195 - tierHeight * 0.68} width={cakeWidth} height="10" fill={baseColor} opacity="0.88" />
                  <rect x={cakeX} y={195 - tierHeight * 0.34} width={cakeWidth} height="10" fill={baseColor} opacity="0.88" />
                </>
              )}
              <ellipse
                cx="160"
                cy={195 - tierHeight}
                rx={cakeWidth / 2}
                ry={shape === 'Round' ? 14 : 8}
                fill={lighterColor}
                stroke={darkerColor}
                strokeWidth="0.8"
              />
              <ellipse
                cx="160"
                cy="195"
                rx={cakeWidth / 2}
                ry={shape === 'Round' ? 12 : 6}
                fill={darkerColor}
                opacity="0.3"
              />
            </>
          )}

          {/* Fondant ribbon */}
          {isFondant && shape !== 'Heart' && (
            <rect
              x={cakeX}
              y="186"
              width={cakeWidth}
              height="8"
              rx="3"
              fill="#C49A5C"
              opacity="0.7"
            />
          )}

          {/* Ganache Drip */}
          {hasDrip && shape !== 'Heart' && (
            <path
              d={`M${cakeX} ${195 - tierHeight} Q160 ${195 - tierHeight + 12} ${cakeX + cakeWidth} ${195 - tierHeight}
                 v22 c-8 14 -14 -6 -22 8 c-8 16 -14 -10 -24 12 c-9 18 -16 -8 -26 6
                 c-10 14 -18 -12 -28 10 c-9 18 -18 -10 -28 4 c-9 12 -18 -12 -28 4
                 c-10 12 -18 -8 -24 2 z`}
              fill="#3F241A"
              opacity="0.92"
            />
          )}

          {/* Piped Rosettes */}
          {hasRosettes && shape !== 'Heart' && (
            <g fill={lighterColor} stroke={darkerColor} strokeWidth="0.7">
              {[-60, -30, 0, 30, 60].map((dx) => (
                <circle key={dx} cx={160 + dx} cy={195 - tierHeight - 3} r="8" />
              ))}
            </g>
          )}

          {/* Pearls along base */}
          {hasPearls && shape !== 'Heart' && (
            <g fill="#FAF6F0" stroke="#DDD5CA" strokeWidth="0.6">
              {Array.from({ length: 13 }).map((_, idx) => (
                <circle key={idx} cx={cakeX + 12 + idx * ((cakeWidth - 24) / 12)} cy="193" r="3.5" />
              ))}
            </g>
          )}
        </g>

        {/* Upper Tier when 2 kg */}
        {isTwoTier && (() => {
          const upperY = shape === 'Heart' ? 62 : 195 - tierHeight - 52
          const upperDripPath = `M108 ${upperY} Q160 ${upperY + 9} 212 ${upperY} v14 c-10 10 -16 -6 -26 8 c-10 12 -16 -6 -26 6 c-10 12 -18 -6 -26 6 c-10 10 -18 -6 -26 4 z`
          return (
            <g>
              <rect
                x="108"
                y={upperY}
                width="104"
                height="54"
                rx={shape === 'Round' || shape === 'Heart' ? 12 : 5}
                fill={isNaked ? spongeHex : 'url(#bodyGrad)'}
                stroke={darkerColor}
                strokeWidth="0.8"
              />
              <ellipse
                cx="160"
                cy={upperY}
                rx="52"
                ry="10"
                fill={lighterColor}
                stroke={darkerColor}
                strokeWidth="0.8"
              />
              {hasDrip && (
                <path
                  d={upperDripPath}
                  fill="#3F241A"
                  opacity="0.92"
                />
              )}
            </g>
          )
        })()}

        {/* Toppings */}
        {(() => {
          const topY = isTwoTier
            ? shape === 'Heart'
              ? 58
              : 195 - tierHeight - 56
            : shape === 'Heart'
              ? 104
              : 195 - tierHeight - 8
          return (
            <g>
              {hasFruits && (
                <g>
                  <circle cx="136" cy={topY} r="7" fill="#B8333D" />
                  <circle cx="156" cy={topY - 3} r="8" fill="#C93B47" />
                  <circle cx="176" cy={topY} r="7" fill="#4B4C88" />
                  <circle cx="190" cy={topY + 2} r="5.5" fill="#B8333D" />
                </g>
              )}
              {hasMacarons && (
                <g>
                  <rect x="118" y={topY - 8} width="22" height="10" rx="5" fill="#E8BEB8" stroke="#D29E97" strokeWidth="0.7" />
                  <rect x="178" y={topY - 10} width="22" height="10" rx="5" fill="#C9D6C3" stroke="#9FB397" strokeWidth="0.7" />
                </g>
              )}
              {hasFlowers && (
                <g>
                  <circle cx="122" cy={topY + 4} r="8" fill="#F6E8E4" stroke="#D9A8A1" strokeWidth="1" />
                  <circle cx="122" cy={topY + 4} r="3.5" fill="#C9726D" />
                  <circle cx="196" cy={topY + 5} r="7" fill="#FAF6F0" stroke="#D8CEC2" strokeWidth="1" />
                  <circle cx="196" cy={topY + 5} r="3" fill="#C49A5C" />
                </g>
              )}
              {hasChoco && (
                <g fill="#42261C">
                  <polygon points="145,76 154,56 164,74" transform={`translate(0, ${topY - 72})`} />
                  <polygon points="162,76 173,58 180,75" transform={`translate(0, ${topY - 72})`} />
                </g>
              )}
              {hasGold && (
                <g fill="#D4AF37">
                  <polygon points="130,130 135,126 138,133" />
                  <polygon points="180,145 186,142 184,149" />
                  <polygon points="154,158 160,154 159,161" />
                </g>
              )}
              {hasCandles && (
                <g>
                  <rect x="148" y={topY - 24} width="4" height="20" rx="1" fill="#FAF6F0" stroke="#D8CEC2" />
                  <ellipse cx="150" cy={topY - 28} rx="2.5" ry="4" fill="#F2B84D" />
                  <rect x="168" y={topY - 24} width="4" height="20" rx="1" fill="#FAF6F0" stroke="#D8CEC2" />
                  <ellipse cx="170" cy={topY - 28} rx="2.5" ry="4" fill="#F2B84D" />
                </g>
              )}
              {hasTopper && (
                <g>
                  <line x1="160" y1={topY} x2="160" y2={topY - 32} stroke="#C49A5C" strokeWidth="2" />
                  <circle cx="160" cy={topY - 36} r="10" fill="none" stroke="#C49A5C" strokeWidth="1.6" />
                </g>
              )}
            </g>
          )
        })()}
      </svg>

      {message?.trim() && (
        <div className="mx-auto mt-1 max-w-[260px] rounded-full border border-line bg-white/90 px-4 py-1.5 text-center shadow-soft">
          <p className="truncate font-serif italic text-[14px] text-roseDark">
            “{message.trim()}”
          </p>
        </div>
      )}
    </div>
  )
}
