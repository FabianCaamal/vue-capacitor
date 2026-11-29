export interface Contract {
  number: string
  status: string
  balance: string
  nextPayment: string
  paymentAmount: string
  image: string
}

export interface ContractResponse {
  customerName: string
  contract: Contract
}
