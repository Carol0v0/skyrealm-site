import { Link } from "react-router-dom";
import PageShell from "../components/PageShell";

const NotFound = () => (
  <PageShell>
    <div className="glass mx-auto max-w-xl rounded-2xl p-8 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-sky-600">404</p>
      <h1 className="mt-4 text-4xl font-black text-sky-950">这个页面还没开放</h1>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-skyrealm px-5 py-3 font-bold text-white">
        返回首页
      </Link>
    </div>
  </PageShell>
);

export default NotFound;
