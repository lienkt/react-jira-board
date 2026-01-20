import React from 'react'

interface TypographyProps extends React.PropsWithChildren{
  className?: string,
  component?: 'div' | 'span' | 'p'
}

function Typography({ children, component: Component = 'div', className = '' }: TypographyProps) {
  const defaultClass = '';

  const combinedClass = `${defaultClass} ${className}`.trim();

  return (
    <Component
      className={combinedClass}
    >
      {children}
    </Component>
  )
}

export default Typography