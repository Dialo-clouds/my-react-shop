import { useCart } from "../hooks/useCart"

const CartItem = ({ item }) => {
    const { increaseQty, decreaseQty, removeItem } = useCart();

    const { id, title, image, price,
         quantity } = item;

    return (
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "15px",
            borderBottom: "1px solid #ddd",
            paddingBottom: "10px"
          }}  
        >
            <img 
            src={image}
            alt={title}
            width="50"
            />

            <div
             style={{flex: 1 }}>
                <p>{title}</p>

                <p>${(price * quantity).toFixed(2)}</p>
                <div >
                    <button onClick={() => decreaseQty(id)} >-</button>
                    <span style={{margin: "0 10px"}}>
                        {quantity}
                    </span>
                    <button onClick={() => increaseQty(id)}>
                        +
                    </button>
                </div>
            </div>

            <button onClick={() => removeItem(id)}>
                Remove
            </button>

        </div>
    );
};

export default CartItem