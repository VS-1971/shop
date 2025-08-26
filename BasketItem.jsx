
export function BasketItem (props) {
    const {
        id,
        name,
        price,
        quantity,
    } = props;
    return (
        <li className='collection-item' id = {id}>
            {name} * {quantity} = {price}
            <span className='secondary-content'>
                <i className='material-icons basket-delete'>close</i>
            </span>
        </li>
    );
}

//-------------------------------------------------


