import classNames from 'classnames'

function Button({ variant, size, onClick, children, className }) {

	const classes = classNames(
		className,
		'btn',
		variant === 'primary' && 'btn-primary',
		variant === 'secondary' && 'btn-secondary',
		size === 'sm' && 'btn-sm',
		size === 'md' && 'btn-md'
	)

	return (
		<button onClick={onClick} className={classes}>
			{children}
		</button>
	)
}

export default Button