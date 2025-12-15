import React from 'react';

interface ButtonProps {
    label: string;
    onClick?: () => void;
    disabled?: boolean;
    variant?: 'primary' | 'secondary';
    isBig?: boolean
}

const defaultStyle = {
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    fontSize: '17px',
    fontWeight: '500',
    padding: '12px 24px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
}

export const Button023: React.FC<ButtonProps> = ({ 
    label, 
    onClick, 
    disabled = false,
    variant = 'primary',
    isBig
}) => {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`btn btn-${variant}`}
            style={
                {...defaultStyle,
                    width: isBig ? '100%' : ''
                }
            }
        >
            {label}
        </button>
    );
};

export default Button023;