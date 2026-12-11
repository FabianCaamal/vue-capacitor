import { regexes } from '@/utils/regexes'

export const validInput = {
  isValidName(name: string) {
    return regexes.normalizedName.test(name)
  },
  isValidEmail(email: string) {
    return regexes.email.test(email)
  },
  isValidPhoneNumber(phoneNumber: string) {
    const isPhone = regexes.phoneNumber.test(phoneNumber)
    const isLengthValid = phoneNumber.length >= 10

    return isPhone && isLengthValid
  },
  isValidCurp(curp: string) {
    return regexes.curp.test(curp)
  },
}
