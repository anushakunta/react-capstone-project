//import { useContext } from 'react';
import { useSelector,useDispatch } from 'react-redux';

import { setIsCartOpen } from '../../store/cart/cart.action';
import { CartContext } from '../../context/cart.context';
import { selectIsCartOpen,selectCartCount } from '../../store/cart/cart.selector';
import  {ShoppingIcon, CartIconContainer, ItemCount} from'./cart-icon.styles';


const CartIcon = () => {
    const dispatch = useDispatch();
    //const {isCartOpen1, setIsCartOpen,cartCount} = useContext(CartContext);
    const cartCount = useSelector(selectCartCount);
    const isCartOpen = useSelector(selectIsCartOpen)
    const toggleIsCartOpen = () => dispatch(setIsCartOpen(!isCartOpen));
    return(
        <CartIconContainer onClick={toggleIsCartOpen}>
            <ShoppingIcon className='shopping-icon'/>
            <ItemCount>{cartCount}</ItemCount>
        </CartIconContainer>
    )
}
export default CartIcon;