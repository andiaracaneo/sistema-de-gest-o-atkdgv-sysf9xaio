/* General utility functions (exposes cn) */
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merges multiple class names into a single string
 * @param inputs - Array of class names
 * @returns Merged class names
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats a string to standard CPF format (000.000.000-00)
 */
export function formatCPF(value: string) {
  const v = value.replace(/\D/g, '').slice(0, 11)
  if (v.length >= 10) return v.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  if (v.length >= 7) return v.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3')
  if (v.length >= 4) return v.replace(/(\d{3})(\d{1,3})/, '$1.$2')
  return v
}

/**
 * Validates a Brazilian CPF using standard mathematical algorithm
 */
export function validateCPF(cpf: string): boolean {
  if (!cpf) return false
  const cleanCpf = cpf.replace(/[^\d]+/g, '')
  if (cleanCpf.length !== 11) return false

  // Reject known invalid repeating sequences
  if (/^(\d)\1+$/.test(cleanCpf)) return false

  let sum = 0
  let remainder

  for (let i = 1; i <= 9; i++) {
    sum = sum + parseInt(cleanCpf.substring(i - 1, i)) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cleanCpf.substring(9, 10))) return false

  sum = 0
  for (let i = 1; i <= 10; i++) {
    sum = sum + parseInt(cleanCpf.substring(i - 1, i)) * (12 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(cleanCpf.substring(10, 11))) return false

  return true
}
