import { Fragment } from 'react';
import { useSelector } from 'react-redux';
import { selectCategoriesMap,selectCategoriesIsLoading } from '../../store/categories/category.selector';

//import { CategoriesContext } from '../../context/categories.context';
import CategoryPreview from '../../components/category-preview/category-preview.component';
import Spinner from '../../components/spinner/spinner.component';

const CategoriesPreview = () => {
  //const { categoriesMap } = useContext(CategoriesContext);
  const categoriesMap = useSelector(selectCategoriesMap);
  const isLoading = useSelector(selectCategoriesIsLoading);
  return (
    <Fragment>
      {
        isLoading ? (<Spinner />) :
        (categoriesMap && Object.keys(categoriesMap).map((title) => {
            const products  = categoriesMap[title]
            return <CategoryPreview key={title} title={title} prodcuts={products}/>
        }) )
      }
    </Fragment>
  )
}

export default CategoriesPreview;
