type SymbolName = 'arrow' | 'close' | 'whatsapp' | 'corners' | 'northeast'

export function Icon({
  name,
  direction = '',
}: {
  name: SymbolName
  direction?: 'up' | 'down' | 'left' | ''
}) {
  return (
    <svg className={'icon ' + direction} aria-hidden="true">
      <use href={'#' + name} />
    </svg>
  )
}

export function Symbols() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="symbols">
      <symbol id="northeast" viewBox="0 0 24 24">
        <path d="M4 20 20 4M5 4h15v15" />
      </symbol>
      <symbol id="arrow" viewBox="0 0 24 24">
        <path d="M2 12h20M14 4l8 8-8 8" />
      </symbol>
      <symbol id="corners" viewBox="0 0 24 24">
        <path d="M2.5 9V2.5H9m6 0h6.5V9m0 6v6.5H15m-6 0H2.5V15" />
      </symbol>
      <symbol id="close" viewBox="0 0 24 24">
        <path d="m4 4 16 16M20 4 4 20" />
      </symbol>
      <symbol id="whatsapp" viewBox="0 0 24 24">
        <path d="m2.5 21.5 1.4-5.1a9.5 9.5 0 1 1 3.7 3.7Z" />
        <path
          stroke="none"
          fill="currentColor"
          d="M8.4 6.8c.44 0 .73.01.95.55l1.04 2.4c.12.29.05.5-.17.78l-.74.91c-.1.14-.16.26-.04.48a8 8 0 0 0 3.79 3.24c.28.11.42.1.57-.08l1.08-1.35c.2-.25.45-.25.73-.13l2.25 1.04c.32.16.5.28.48.61-.08 1.01-.3 1.59-1.14 2.07-1.06.65-2.31.75-4.38-.15a11.75 11.75 0 0 1-5.85-5.26C5.57 9.37 6.72 7.8 7.2 7.27c.33-.35.7-.47 1.2-.47Z"
        />
      </symbol>
    </svg>
  )
}
