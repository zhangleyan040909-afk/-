import { portals } from "./site-data";

export default function Home() {
  return (
    <main className="home-stage">
      <nav className="home-nav" aria-label="主导航">
        <a className="home-brand" href="/" aria-label="返回首页">
          <span>织</span>
          <span>歌</span>
          <span>构</span>
        </a>
        <div>
          {portals.slice(0, 3).map((portal) => (
            <a key={portal.href} href={portal.href}>
              {portal.mark}
            </a>
          ))}
        </div>
      </nav>

      <section className="home-board" aria-labelledby="site-title">
        <div className="home-art" aria-hidden="true" />
        <div className="home-copy">
          <p className="seal-line">广西壮锦与侗族村寨暑期社会实践</p>
          <h1 id="site-title">
            <span>织、歌、构：</span>
            <span>锦纹里的</span>
            <span>风雨桥</span>
          </h1>
          <p>
            经纬藏山，歌声过桥；檐下听雨，村中问艺。行前先立一座线上展馆，
            待入桂之后，把织机声、歌师语、桥楼影与驻村人的故事一一归档。
          </p>
        </div>

        <div className="portal-grid" aria-label="主题入口">
          {portals.map((portal) => (
            <a
              className={`portal portal-${portal.slug}`}
              href={portal.href}
              key={portal.href}
            >
              <span className="portal-ornament" aria-hidden="true">
                <i className="roof roof-one" />
                <i className="roof roof-two" />
                <i className="roof roof-three" />
                <i className="pillar pillar-left" />
                <i className="pillar pillar-right" />
                <i className="bridge-line" />
                <i className="brocade-dot dot-one" />
                <i className="brocade-dot dot-two" />
              </span>
              <span className="portal-mark">{portal.mark}</span>
              <strong>{portal.title}</strong>
              <em>{portal.verse}</em>
            </a>
          ))}
        </div>

        <div className="home-note">
          <span>可先浏览</span>
          <a href="/patterns">纹样图谱</a>
          <a href="/people">人物采集</a>
          <a href="/field">五日实践</a>
        </div>
      </section>
    </main>
  );
}
