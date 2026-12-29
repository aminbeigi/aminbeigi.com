import { Link } from 'react-router-dom';
import goose from '../../../assets/goose.png';

const LINK_CLASS_NAME =
  'underline decoration-white/25 underline-offset-4 hover:text-violet-400';

function GooseFooter() {
  return (
    <footer className="pt-10 font-grotesk">
      <div className="flex items-end gap-4 border-b border-white/15 pl-2">
        {/* Flipped to face its speech bubble, with its feet on the line */}
        <img
          src={goose}
          alt="A goose"
          className="-mb-0.5 size-24 shrink-0 -scale-x-100"
        />
        <p className="mb-9 rounded-2xl rounded-bl-none bg-primary-white px-5 py-2.5 text-lg text-background-black">
          Honk. That's all of it.
        </p>
      </div>
      <div className="flex gap-7 pt-4 text-text-grey">
        <Link to="/blog" className={LINK_CLASS_NAME}>
          Read the blog
        </Link>
        <a href="mailto:me@aminbeigi.com" className={LINK_CLASS_NAME}>
          Say hello
        </a>
      </div>
    </footer>
  );
}

export default GooseFooter;
