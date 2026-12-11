export const passwordRules = {
  uppercase: /\p{Lu}/u,
  special: /[^\p{L}\p{N}\s]/u,
  length: /.{8}/u,
}

export const regexes = {
  username: /^[a-zA-Z0-9_]{3,16}$/,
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
