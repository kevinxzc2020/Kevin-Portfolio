// Keeps hyphenated words, and the end of the company's name, in one piece at the end of a line:
// "Wi-Fi", not "Wi-" and "Fi"
export default function Text({ children }) {
  return children
    .split(/(\w+(?:-\w+)+|Supplys Co\.)/)
    .map((part, i) => (i % 2 ? <span key={i} className="whole">{part}</span> : part))
}
