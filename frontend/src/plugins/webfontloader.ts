export async function loadFonts() {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900'
  document.head.append(link)
}
