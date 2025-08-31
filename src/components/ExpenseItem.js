// src/components/ExpenseItem.js
import React from 'react';

const ExpenseItem = ({ expense, deleteExpense }) => {
  return (
    <li>
      <span>{expense.title} - ${expense.amount.toFixed(2)} on{' '}</span>
      <span>{expense.date.toLocaleDateString()} {'  '}</span>
      <button onClick={() => deleteExpense(expense.id)}>Delete</button>
    </li>
  );
};

export default ExpenseItem;
