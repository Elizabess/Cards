import React from 'react';
import Card from './components/Card';

function App() {
    return (
        <div className="container mt-5">
            <h1>Карточки</h1>
            <div className="row">
                <div className="col">
                    <Card 
                        title="Карточка 1" 
                        image="https://via.placeholder.com/150"
                    >
                        Это текст для первой карточки.
                    </Card>
                </div>
                <div className="col">
                    <Card 
                        title="Карточка 2" 
                        image="https://via.placeholder.com/150"
                    >
                        Это текст для второй карточки.
                    </Card>
                </div>
                <div className="col">
                    <Card 
                        title="Карточка 3" 
                        image="https://via.placeholder.com/150"
                    >
                        Это текст для третьей карточки.
                    </Card>
                </div>
            </div>
        </div>
    );
}

export default App;
