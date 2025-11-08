import {CategoryContainer, Title} from './category.styles';
import { useParams } from 'react-router-dom';
import { Fragment, useContext, useEffect, useState} from 'react';
import { useSelector } from 'react-redux';

//import { CategoriesContext } from '../../context/categories.context';
import ProductCard from '../../components/product-card/product-card.component';
import { selectCategoriesMap, selectCategoriesIsLoading } from '../../store/categories/category.selector';
import Spinner from '../../components/spinner/spinner.component';

const Category = () => {
    const { category } = useParams();
    //const { categoriesMap } = useContext(CategoriesContext);
    const categoriesMap = useSelector(selectCategoriesMap);
    const [products, setProducts] = useState(categoriesMap ? categoriesMap[category] : null);
    const isLoading = useSelector(selectCategoriesIsLoading);

    useEffect(() => {
        if (categoriesMap) {
            setProducts(categoriesMap[category]);
        }
    }, [category, categoriesMap]);

    return (
        <Fragment>
            <Title>{category.toUpperCase()}</Title>
            { isLoading ? (<Spinner />) : 
                (
                    <CategoryContainer>
                        {
                            products && products.map((product) => 
                                <ProductCard key={product.id} product={product} />
                            )
                        }
                    </CategoryContainer>
                )
             }
            
        </Fragment>
    )

}

export default Category;