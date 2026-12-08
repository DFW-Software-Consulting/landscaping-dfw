// Splits a title around an accent phrase so the phrase can be styled.
// Returns [before, accent, after]; if the phrase is missing the whole title is "before".
export const splitAccent = (title, accent) => {
  const index = accent ? title.indexOf(accent) : -1
  if (index === -1) return [title, '', '']
  return [title.slice(0, index), accent, title.slice(index + accent.length)]
}
