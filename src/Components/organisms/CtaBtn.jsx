
import { Link } from "react-router-dom";

function CtaBtn({ text, onClick, ...props }) {
    const className = "inline-flex w-full md:w-fit items-center justify-center py-[17px] px-[30px] text-[16px] text-primary font-semibold bg-gradient-to-r from-accent-secondary to-accent rounded-4xl hover:bg-gradient-to-r hover:from-accent hover:to-accent-secondary transition-colors duration-300 ease-in-out";

    if (props.to) {
        return (
            <Link {...props} className={className}>
                {text}
            </Link>
        );
    }

    if (props.href) {
        return (
            <a {...props} className={className}>
                {text}
            </a>
        );
    }

    return (
        <button
            type="button"
            onClick={onClick}
            {...props}
            className={className}
        >
            {text}
        </button>
    )
}

export default CtaBtn