import React from 'react';
import Card, {CardVariant} from "./components/Card";

const App = () => {
    return (
        <div>
            <Card
                onClick={(num) => console.log('Card CLICKED!!!', num)}
                width={'200px'}
                height={'200px'}
                variant={CardVariant.outlined}>
                <button>Кнопка</button>
            </Card>
        </div>
    );
};

export default App;