import { Fragment } from 'react';
import { useSelector } from 'react-redux';
import { selectCategoriesMap } from '../../store/categories/category.selector';

//import { CategoriesContext } from '../../context/categories.context';
import CategoryPreview from '../../components/category-preview/category-preview.component';

const CategoriesPreview = () => {
  //const { categoriesMap } = useContext(CategoriesContext);
  const categoriesMap = useSelector(selectCategoriesMap);
  console.log('CategoriesPreview Render', categoriesMap);
  return (
    <Fragment>
      {
        categoriesMap && Object.keys(categoriesMap).map((title) => {
            const products  = categoriesMap[title]
            return <CategoryPreview key={title} title={title} prodcuts={products}/>
        }) 
      }
    </Fragment>
  )
}

export default CategoriesPreview;
