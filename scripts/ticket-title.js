const titlePattern = /^(?:fix|feat!?|docs|chore|test|ci|refactor): \[ST-([1-9]\d*)\] \S/

export const isTicketTitle = (header, ticketNumber) => titlePattern.exec(header)?.[1] === ticketNumber
