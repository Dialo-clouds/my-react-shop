export const cartReducer = (state, action) => {

    switch (action.type) {
        case "ADD_ITEM": {
            const exists = state.find(item => item.id === action.payload.id);

            if (exists) {
                return state.map(item => 
                    item.id === action.payload.id
                    ? {...item, quantity:
                        item.quantity + 1}
                        : item
                );
            }

            return [...state,
                {...action.payload, quantity: 1}];
        }
        case "REMOVE_ITEM":
            return state.filter(item => 
                item.id !== action.payload
            );

            case "INCREASE_QTY":
                return state.map(item =>
                    item.id === action.payload
                    ? {...item, quantity:
                        item.quantity + 1
                    }
                    :item
                );
            case "DECREASE_QTY":
                return state.map(item => item.id === action.payload
                    ? {...item,quantity:
                        Math.max(1, item.quantity - 1) 
                    }
                    :item
                );

        case "CLEAR_CART":
            return[];

            default:
                return state;
    }
};