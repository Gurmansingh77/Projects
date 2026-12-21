import { useEffect, useState } from "react";
import axios from "axios";
import Ui from "./Ui";


function TrashIcon() {
  return (
    <svg
      className="size-full fill-none stroke-current stroke-2"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  );
}

function App() {
  const [urls, setUrls] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [currentUrl, setCurrentUrl] = useState(null);

  async function fetchUrls() {
    const res = await axios.get("/api/url/get");
    const responseData = res.data;

    setUrls(responseData.data.urls);
    console.log(responseData);

    console.log(res);
  }

  async function createShortUrl(){
    const res = await axios.post("/api/url",{
    url:inputValue})

    setCurrentUrl({
      originalUrl:res.data.data.originalUrl,
      shortCode:res.data.data.shortCode
    })

    setInputValue("")
    fetchUrls()
  }

  async function deleteUrl(id){
    const res = await axios.delete(`/api/url/${id}`)
    fetchUrls()
  }

  useEffect(() => {
    fetchUrls();
  }, []);
  return (
    
    <main className="select-none relative min-h-screen overflow-hidden bg-linear-to-br from-slate-50 via-indigo-50/40 to-white text-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-300/20 blur-3xl motion-safe:animate-pulse"
      />
      <nav
        className="relative mx-auto flex h-19 w-full max-w-6xl items-center justify-between border-b border-slate-200/80 px-5"
        aria-label="Main navigation"
      >
        <a
          className="group inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-800"
          href="#"
          aria-label="Shortly home"
        >
          <span
            className="grid size-9 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-600/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-violet-700"
            aria-hidden="true"
          >
            <svg
              className="size-5 fill-none stroke-current stroke-2"
              viewBox="0 0 24 24"
            >
              <path d="M10 13.5 14 9.5m-6.2 7.7-1.1 1.1a4 4 0 0 1-5.7-5.7l4-4a4 4 0 0 1 5.7 0m3.3 1.3 1.1-1.1a4 4 0 0 1 5.7 5.7l-4 4a4 4 0 0 1-5.7 0" />
            </svg>
          </span>
          <span>shortly</span>
        </a>
        <span className="inline-flex items-center gap-2.5 text-xs font-medium text-slate-500 sm:text-sm">
          <span className="size-2 rounded-full bg-emerald-400 ring-4 ring-emerald-100" />
          Your workspace
        </span>
      </nav>

      <section className="relative mx-auto w-full max-w-3xl px-4 pb-16 pt-14 sm:pt-18">
        <header className="mb-9 text-center">
          <p className="mb-3 text-xs font-bold tracking-widest text-violet-600">
            YOUR LINKS, JUST SHORTER
          </p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-800 sm:text-5xl">
            Shorten links.
            <br className="sm:hidden" />{" "}
            <span className="bg-linear-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Share faster.
            </span>
          </h1>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Turn long URLs into short, shareable links in seconds.
          </p>
        </header>

        {/* form  */}
        <section
          className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-indigo-950/5 backdrop-blur-sm transition duration-300 hover:shadow-2xl hover:shadow-violet-900/10 sm:p-6"
          aria-labelledby="shorten-title"
        >
          <label
            id="shorten-title"
            className="mb-2.5 block text-xs font-semibold text-slate-700"
            htmlFor="long-url"
          >
            Paste your long URL
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-slate-400 transition duration-200 focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10">
              <svg
                className="size-5 shrink-0 fill-none stroke-current stroke-2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M10 13.5 14 9.5m-6.2 7.7-1.1 1.1a4 4 0 0 1-5.7-5.7l4-4a4 4 0 0 1 5.7 0m3.3 1.3 1.1-1.1a4 4 0 0 1 5.7 5.7l-4 4a4 4 0 0 1-5.7 0" />
              </svg>
              <input
              onChange={(e) => setInputValue(e.target.value)}
              value={inputValue}
                id="long-url"
                type="url"
                className="h-full min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                placeholder="https://example.com/your-very-long-link"
              />
            </div>
            <button
            onClick={createShortUrl}
              className="group inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-violet-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-700/25 active:translate-y-0 active:scale-95 motion-reduce:transform-none"
              type="button"
            >
              Shorten URL
              <span
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          </div>
          <p className="mt-2.5 text-xs text-slate-400">
            Your short link will be ready to share.
          </p>
        </section>

        <section className="mt-10" aria-labelledby="links-title">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2
                id="links-title"
                className="text-base font-bold tracking-tight text-slate-800"
              >
                Recent links
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Your shortened URLs, all in one place.
              </p>
            </div>
            <span className="rounded-lg bg-violet-100 px-2.5 py-1.5 text-xs font-bold tracking-wider text-violet-700">
              {urls.length}
            </span>
          </div>

          <div className="grid gap-2.5">
            {urls.map((link) => (
              <article
                className="group flex min-h-20 items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 p-3.5 shadow-sm shadow-slate-900/5 transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:bg-white hover:shadow-lg hover:shadow-violet-900/5 sm:gap-4 sm:px-4"
                key={link.code}
              >
                <div className="flex w-12 shrink-0 flex-col items-center gap-1 border-r border-slate-100 pr-2 sm:w-14">
                  <span className="text-sm font-semibold tracking-tight text-slate-400">
                    {link.clicks}
                  </span>
                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    CLICKS
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="mb-1.5 w-fit max-w-full truncate rounded-md bg-violet-50 px-2 py-1 text-xs font-bold text-violet-700 transition-colors group-hover:bg-violet-100">
                    <a href={`${link.originalUrl}`} target="_blank">{link.shortCode}</a>
                  </p>
                  <p
                    className="truncate text-xs text-slate-400 w-100"
                    title={link.originalUrl}
                  >
                    {link.originalUrl}
                  </p>
                </div>
                <button
                  className="grid size-9 shrink-0 place-items-center rounded-lg border border-slate-200 text-slate-400 transition duration-200 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500 active:scale-95"
                  type="button"
                  onClick={() => {deleteUrl(link._id)}}
                  aria-label={`Delete ${link.shortCode}`}
                  title="Delete link"
                >
                  <span className="size-4 transition-transform duration-200 group-hover:scale-105">
                    <TrashIcon />
                  </span>
                </button>
              </article>
            ))}
          </div>

          <p className="mt-3 text-center text-xs text-slate-400">
            Sample links for preview
          </p>
        </section>
      </section>
      <footer className="relative pb-6 text-center text-xs text-slate-400">
        Shorter links, easier sharing.
      </footer>
    </main>
  );
}

export default App;