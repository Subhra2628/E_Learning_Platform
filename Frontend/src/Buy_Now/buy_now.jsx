import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
function BuyNowButton({ course, onBuyNow }) {

    const { isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const navigate = useNavigate();

    const handleClick = () => {

        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        onBuyNow(course);
    };

    return (
        <button
            type="button"
            onClick={handleClick}
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white"
        >
            Buy Now
        </button>
    );
}

export default BuyNowButton;
