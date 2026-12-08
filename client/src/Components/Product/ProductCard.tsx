import { Link } from 'react-router';
import type {ProductItemType} from './Product.type';

import './ProductCard.css';

function App({productItem}: {productItem:ProductItemType}) {
  return (
    <Link to={"/catalog/" + "id=" +productItem.id}>
      <div key={productItem.id} className="product-card">
        <img src={productItem.pictureUrl} />
        <div className='product-description semi-bold'>
          <p className='uppercase font-sm'>{productItem.name}</p>
          <p className='purple'>${(productItem.price/100).toFixed(2)}</p>
        </div>
      </div>
    </Link>
  )
}

export default App
