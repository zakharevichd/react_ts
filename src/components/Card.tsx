import React, {PropsWithChildren, useState} from 'react';

export enum CardVariant {
    outlined = 'outlined',
    primary = 'primary'
}

interface ICardProps extends PropsWithChildren {
    width?: string;
    height?: string;
    variant: CardVariant;
    onClick: (num: number) => void
}

const Card: React.FC<ICardProps> =
    ({
         width,
         height,
         variant,
         onClick,
         children
     }) => {
    const [state, setState] = useState(0)
        return (
            <div style={{
                width, height,
                border: variant === CardVariant.outlined ? '5px solid pink' : 'none',
                background: variant === CardVariant.primary ? 'lightgray' : ''
            }}
                 onClick={() => onClick(state)}
            >
                {children}
            </div>
        );
    };

export default Card;