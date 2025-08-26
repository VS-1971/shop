
export function GoodsItem (props) {

    const {
        id,
        name,
        description,
        price,
        background,
        addToBasket = Function.prototype,
    } = props;

    return (
        <div className='card'>
            <div className='card-image'>
                <img
                    src={ background }
                    alt={name}
                />
            </div>
            <span classNameNameName='card-title'>{name}</span>
            <div className='card-content'>
                <p>{description}</p>
            </div>
            <div className='card-action'>
                <button
                    className='btn'
                    onClick={()=>
                        addToBasket({
                            id,
                            name,
                            price,
                        })
                    }
                >
                    Купить
                </button>
                <span className='price right'>{price}</span>
            </div>
        </div>
    );
}

