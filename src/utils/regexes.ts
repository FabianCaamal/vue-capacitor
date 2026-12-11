export const passwordRules = {
  uppercase: /\p{Lu}/u,
  special: /[^\p{L}\p{N}\s]/u,
  length: /.{8}/u,
}

export const regexes = {
  username:
    /^[A-Z][AEIOUX][A-Z]{2}\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])[HMX](?:AS|B[CS]|C[CLMSH]|D[FG]|G[TR]|HG|JC|M[CNS]|N[ETL]|OC|PL|Q[TR]|S[PLR]|T[CSL]|VZ|YN|ZS)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d]\d$/,
  password: new RegExp(
    `^(?=.*${passwordRules.uppercase.source})(?=.*${passwordRules.special.source})(?=${passwordRules.length.source}).+$`,
    'u',
  ),
  curp: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]{2}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phoneNumber: /^\+?[1-9]\d{1,14}$/,
  normalizedName: /^[a-zA-ZáàâäãåçéèêëíìîïñóòôöõúùûüýÿæœÁÀÂÄÃÅÇÉÈÊËÍÌÎÏÑÓÒÔÖÕÚÙÛÜÝŸÆŒ ]{2,}$/,
  onlyLetters: /[^a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]/g,
}
