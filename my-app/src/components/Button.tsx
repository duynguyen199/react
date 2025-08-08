import React from 'react'

type Props = {
    text: string,
    onClick: ()=> void,
    variant?:'primary' | "secondary",
    disable?: boolean
}

const Button = (props: Props) => {
  return (
    <div>Button</div>
  )
}

export default Button