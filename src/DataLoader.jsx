import { render } from '@testing-library/react';
import React from 'react'

export default function DataLoader() {
    const data=['Alice','Mohamed','Rachid'];
  return (
    <div>{render(data)}</div>
  )
}
