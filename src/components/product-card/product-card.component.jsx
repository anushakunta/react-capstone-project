import { useDispatch,useSelector } from 'react-redux';
import {ProductCardContainer, Footer,Name,Price} from './product-card.styles';
import Button, {BUTTON_TYPE_CLASSES} from '../button/button.component';
//import { useContext } from 'react';
//import { CartContext } from '../../context/cart.context';
import { addItemToCart } from '../../store/cart/cart.action';
import { selectCartItems } from '../../store/cart/cart.selector';

const ProductCard = ({product}) => {
    const {name,price,imageUrl} = product;
    const dispatch = useDispatch();
    const cartItems = useSelector(selectCartItems);
   
    const addProductToCart = () =>  dispatch(addItemToCart(cartItems,product));

    /* const {currentUser} = useContext(UserContext);
    const {addItemToCart} = useContext(CartContext);
    const handleClick = () => {
        if(currentUser){
            addItemToCart(product); 
        } else {
            alert("Please sign in to add items to your cart");
        }
    } */

  return (
    <ProductCardContainer>
        <img src={imageUrl} alt={`${name}`} />
        <Footer>
            <Name>{name}</Name>
            <Price>{price}</Price>
        </Footer>
        <Button buttonType={BUTTON_TYPE_CLASSES.inverted} onClick={addProductToCart}>Add to Cart</Button>
    </ProductCardContainer>
  )
}
export default ProductCard;