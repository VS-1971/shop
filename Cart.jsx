
// export function Cart (props) {
//     const { quantity = 0, handleBasketShow = Function.prototype} = props;
//     return (
//         <div
//             className='cart'
//             onClick={handleBasketShow}
//         >
//             <i className='material-icons'>add_shopping_cart</i>
//             {quantity ? <span>{quantity}</span> : null}
//         </div>
//     );
// }

export function Cart (props) {
    const {quantity = 0, handleBasketShow = Function.prototype} = props;

    return (
        <div className='cart' onClick = {handleBasketShow}>
            <i className='material-icons'>add_shopping_cart</i>
            {quantity ? <span>{quantity}</span> : null}
        </div>
    );
}