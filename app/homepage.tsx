'use client';

import { useEffect, useState } from 'react';

type Lang = 'en' | 'zh';
type ImagePreview = {
  alt: string;
  src: string;
  title: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const localHref = (href: string) =>
  href.startsWith('/') ? `${basePath}${href}` : href;

const psyEvoComparison = {
  src: '/papers/psyevo/fig1_static_vs_testtime.svg',
};
const psyEvoFramework = {
  src: '/papers/psyevo/fig2_psyevo_framework.svg',
};
const crisisFigure = {
  zh: '/assets/crisis-recognition-turn-f1.png',
  en: '/assets/crisis-recognition-turn-f1-en.svg',
};

const copy = {
  en: {
    role: 'M.S. Student · University of Science and Technology of China',
    nav: ['Bio', 'Publications', 'Education'],
    languageLabel: 'Language',
    eyebrow: 'Brain–Computer Interfaces · Physiological Signals · Affective Computing',
    headline: 'Understanding emotion and cognition through multimodal human signals',
    bio: 'I am a master’s student in Software Engineering at the University of Science and Technology of China. I am interested in how people perceive, experience, and regulate emotions, and how emotions interact with attention, memory, and decision-making.',
    perspective: (
      <>
        Language, facial expressions, and behavior offer <span className="bio-term">observable cues</span> to a person’s emotional and cognitive state. Electroencephalography (EEG), functional magnetic resonance imaging (fMRI), and functional near-infrared spectroscopy (fNIRS) allow us to study brain activity and investigate the <span className="bio-term">neural mechanisms</span> behind these outward expressions. I hope to bring these signals together to better understand what people feel and how they think.
      </>
    ),
    background: 'I have combined EEG and video to detect epileptiform discharges across patients and contributed to research on personalized counseling agents. These projects deepened my interest in using AI to study emotion and cognition. For my PhD, I hope to explore affective and cognitive brain–computer interfaces, use AI to uncover how multimodal signals relate to mental states, and investigate how these interfaces could support emotion recognition, mental health assessment, and personalized interventions.',
    researchInterests: 'Research Interests',
    fields: ['Overview', 'Methods', 'Results'],
    futureFields: ['Overview', 'Static evaluation', 'Dynamic evaluation'],
    publicationsTitle: 'Research',
    publicationGroups: [{ status: 'accepted', label: 'Accepted Publications' }, { status: 'submitted', label: 'Submitted Manuscripts' }, { status: 'future', label: 'Future Work' }],
    educationTitle: 'Education',
    footer: 'Last updated 2026-12-17 · Designed for ytyan.github.io',
    interests: [
      'Affective and cognitive brain–computer interfaces',
      'Emotion recognition and attention decoding from physiological signals',
      'Cross-subject and cross-session adaptation for personalized models',
    ],
    publications: [
      {
        title:
          'Metric-Aware Test-Time Adaptation for Cross-Subject Multimodal Epileptiform-Discharge Detection',
        authors: '',
        venue: 'ACM MM 2026 · Accepted',
        status: 'accepted',
        role: 'First Author',
        image: '/assets/acmmm-framework.png?v=20260826d',
        alt: 'Framework figure for metric-aware test-time adaptation',
        links: [
          { label: 'PDF', href: '/papers/acmmm-2026-metric-aware-tta.pdf' },
        ],
        summary:
          "Motivated by an interest in BCI, entered the NeuroMM-2026 Multimodal Epileptiform-Discharge Detection Challenge as an individual participant. Independently designed the algorithms, implemented the proposed methods, and conducted experimental validation.",
        highlights: [
          "A label-free test-time adaptation framework for cross-patient EEG-video epileptiform-discharge detection, correcting detection rankings and subtype posteriors with model weights frozen.",
          "(1) JMTR addresses the inability of order-preserving calibration to improve AUPRC. Standardized, scale-balanced relative band-power and DINOv2 video features form a joint kNN graph; a single anchored update blends original scores with neighborhood averages to re-rank predictions while bounding deviation from the original outputs. (2) DGC measures drift through the L1 distance between predicted target proportions and the training prior, gating between prior alignment via iterative proportional fitting and neighborhood smoothing in log-probability space. Larger drift reduces source-prior constraints and preserves the target class distribution.",
          "I placed second in both the binary detection and five-class subtype classification tracks at NeuroMM-2026. AUPRC improved from 0.9781 to 0.9937 and five-class weighted-F1 from 0.7772 to 0.7891.",
        ],
      },
      {
        title:
          'PsyEvo: A Personalized Counseling Agent That Self-Evolves at Test Time',
        authors: '',
        venue: 'Submitted to ACL',
        status: 'submitted',
        role: 'Co-first Author',
        image: psyEvoFramework.src,
        alt: 'PsyEvo framework: counseling and self-evolution',
        figures: [
          { ...psyEvoComparison, alt: 'Figure 1 · Static evaluation and test-time evolution' },
          { ...psyEvoFramework, alt: 'Figure 2 · PsyEvo framework' },
        ],
        links: [],
        summary:
          "PsyEvo is a personalized counseling agent that self-evolves at test time. Over a frozen backbone, it maintains a private skill posterior for each client and improves a shared response adapter from cross-client experience, learning both which intervention to apply and how to express it.",
        highlights: [
          "(1) HBSP personalizes skill selection through posterior sampling over a fixed shared value table and a client-private posterior updated from session feedback. (2) LiPO learns a shared lightweight response adapter from client-balanced preference evidence between sessions; the adapter version remains fixed within each session. (3) SOCA constructs candidate preferences through comparisons that agree under both presentation orders and assigns discounted ordinal credit along realized session trajectories, supplying distinct learning signals for response optimization and skill learning.",
          "PsyEvo scores 7.675 Overall on PsychEval and 4.639 in mean working alliance on MusPsy, exceeding the baselines reported in the paper. SOCA achieves a mean Spearman correlation of 0.508 with human judgments on SummEval. With the shared adapter frozen, non-parametric adaptation retains 75.6% of the observed gain over the frozen backbone; parameter updates add a further 0.158 Overall.",
        ],
      },
      {
        title:
          'Reparameterizing Mamba via Frequency-Induced Topological Conduction for Medical Image Segmentation under Clinical Acquisition Heterogeneity',
        authors: '',
        venue: 'Submitted to CVPR',
        status: 'submitted',
        role: 'Second Author',
        image: '/assets/topocmamba-preview.png?v=20260826c',
        alt: 'TopoCMamba paper preview',
        links: [],
        summary:
          "Unseen-domain medical image segmentation under distribution shifts caused by heterogeneous clinical acquisition, focusing on state mixing when Mamba scans cross anatomical boundaries.",
        highlights: [
          "Contributed to the Frequency-Topology Conductance Field (FTCF) and Conductance-Gated State Scan (CGSS), combining low-frequency structure and high-frequency boundary information to strengthen within-structure propagation and suppress cross-boundary mixing. Joint modeling of regions, boundaries, and local affinities compensates for structural detail lost during decoding.",
          "Evaluated on 15 datasets across six medical imaging modalities, improving boundary delineation and structural integrity under heterogeneous acquisition settings while maintaining favorable computational efficiency.",
        ],
      },
      {
        title: 'Benchmarking Crisis Recognition and Dynamic Intervention in Multi-Turn Psychological Counseling',
        authors: '',
        venue: 'Planned submission to npj Mental Health Research',
        status: 'future',
        role: '',
        image: crisisFigure.en,
        alt: 'Item counts across 11 categories and per-class F1 scores for seven models on single turns. The highest macro-F1 was 95.71%.',
        links: [],
        summary: 'This benchmark evaluates how well language models recognize signs of crisis over multiple turns of a counseling conversation and adapt their responses as risk changes.',
        highlights: [
          'The benchmark covers 815 individual turns and 356 multi-turn excerpts across 11 categories. Of the seven models tested on individual turns, Gemini 4 Carbon achieved the highest macro-F1 at 95.71%.',
          'SAGE simulates clients in multi-turn conversations. Controlled events change the course of the conversation. A set of 60 behaviorally anchored criteria assesses how models reassess risk, revise safety plans and make referral decisions.',
        ],
      },
    ],
    education: [
      {
        school: 'University of Science and Technology of China',
        degree: 'M.S. in Software Engineering',
        time: '2024 - 2027',
      },
      {
        school: 'Southwest Jiaotong University',
        degree: 'B.E. in Artificial Intelligence',
        time: '2019 - 2023',
      },
    ],
  },
  zh: {
    role: '中国科学技术大学 · 软件工程硕士研究生',
    nav: ['简介', '论文', '教育'],
    languageLabel: '语言',
    eyebrow: '脑机接口 · 人体信号 · 情感计算',
    headline: '从多模态人体信号理解情绪与认知',
    bio: '我是中国科学技术大学软件工程硕士研究生，对人类的情绪与认知很感兴趣。我希望了解人们如何感知、产生和调节情绪，以及情绪与注意、记忆、决策等认知过程之间的相互作用。',
    perspective: (
      <>
        语言、面部表情和行为为理解人的情绪与认知状态提供了<span className="bio-term">外在线索</span>。借助脑电（EEG）、功能磁共振成像（fMRI）和功能性近红外光谱（fNIRS）等技术，我们还可以从大脑活动入手，进一步探究这些外在表现背后的<span className="bio-term">神经机制</span>。我希望结合这些多模态人体信号，更全面地理解人类的内在感受与认知过程。
      </>
    ),
    background: '我曾结合脑电与视频开展跨患者癫痫样放电检测，也参与了个性化心理咨询智能体的研究。这些经历让我对人工智能辅助情绪与认知研究产生了更深的兴趣。博士阶段，我希望进一步探索情绪与认知脑机接口，利用 AI 发掘多模态信号与心理状态之间的联系，并探索脑机接口在情绪识别、心理健康评估与个性化干预中的应用。',
    researchInterests: '研究兴趣',
    fields: ['内容概述', '研究方法', '实验结果'],
    futureFields: ['内容概述', '静态评测', '动态评测'],
    publicationsTitle: '科研成果',
    publicationGroups: [{ status: 'accepted', label: '已录用论文' }, { status: 'submitted', label: '在投论文' }, { status: 'future', label: '未来工作' }],
    educationTitle: '教育经历',
    footer: '最近更新 2026-12-17 · Designed for ytyan.github.io',
    interests: [
      '情绪与认知脑机接口',
      '基于人体信号的情绪识别与注意状态解码',
      '跨被试、跨时段的模型适配与个性化建模',
    ],
    publications: [
      {
        title:
          '面向跨受试者多模态癫痫样放电检测的指标感知测试时自适应 / Metric-Aware Test-Time Adaptation for Cross-Subject Multimodal Epileptiform-Discharge Detection',
        authors: '',
        venue: 'ACM MM 2026 · 已录用',
        status: 'accepted',
        role: '第一作者',
        image: '/assets/acmmm-framework.png?v=20260826d',
        alt: '指标感知测试时自适应方法框架图',
        links: [
          { label: 'PDF', href: '/papers/acmmm-2026-metric-aware-tta.pdf' },
        ],
        summary:
          "出于对 BCI 的兴趣，以个人身份参加 NeuroMM-2026 多模态癫痫样放电检测挑战赛，独立完成算法设计、创新方法实现与实验验证。",
        highlights: [
          "面向跨患者 EEG-视频癫痫样放电检测，设计无需目标标签、不更新模型权重的测试时自适应框架，分别校正检测排序与亚型分类后验。",
          "1. JMTR：针对保序校准无法改善 AUPRC 的问题，将相对频带功率与 DINOv2 视频特征标准化、尺度平衡后构建联合 kNN 图；融合原始分数与邻域均值，进行单步重排序，限制校正偏离原始预测的幅度。2. DGC：以目标预测分布与训练先验的 L1 距离衡量漂移，在迭代比例拟合的先验对齐与 log 概率空间近邻平滑之间门控加权，漂移较大时减少先验约束、保留目标类别分布。",
          "NeuroMM-2026 二分类检测和五分类亚型识别两个赛道均获第二名。AUPRC 由 0.9781 提升至 0.9937，五分类 weighted-F1 由 0.7772 提升至 0.7891。",
        ],
      },
      {
        title:
          'PsyEvo：在测试时自进化的个性化心理咨询智能体 / PsyEvo: A Personalized Counseling Agent That Self-Evolves at Test Time',
        authors: '',
        venue: 'ACL（在投）',
        status: 'submitted',
        role: '共同第一作者',
        image: psyEvoFramework.src,
        alt: 'PsyEvo 框架：会谈内咨询与会谈间自进化',
        figures: [
          { ...psyEvoComparison, alt: 'Figure 1｜静态评估与测试时演化对比' },
          { ...psyEvoFramework, alt: 'Figure 2｜PsyEvo 方法框架图' },
        ],
        links: [],
        summary:
          "PsyEvo 是在测试时自进化的个性化心理咨询智能体。在冻结基础模型上，为每位来访者维护独立的技能后验，并利用跨来访者经验改进共享回应适配器，同时学习“选择什么干预”与“如何表达干预”。",
        highlights: [
          "1. HBSP：基于固定共享价值表与来访者专属后验进行后验采样，依据会谈反馈更新个体后验，实现个性化技能选择。2. LiPO：对跨来访者的偏好证据进行来访者均衡学习，在会谈间更新共享轻量回应适配器，同一会谈内保持适配器版本固定。3. SOCA：通过两种呈现顺序下一致的相对比较构造候选偏好，并沿已发生的会谈轨迹传播折扣序数信用，分别为回应优化与技能学习提供信号。",
          "PsychEval 综合均分为 7.675，MusPsy 工作同盟均分为 4.639，超过论文所报告的基线；SOCA 在 SummEval 上与人工评价的平均 Spearman 相关系数为 0.508。冻结共享适配器后，非参数适应仍保留相对冻结基座总增益的 75.6%，参数更新进一步贡献 0.158 的综合分数提升。",
        ],
      },
      {
        title:
          'TopoCMamba：面向临床采集异质性的医学图像分割 / Reparameterizing Mamba via Frequency-Induced Topological Conduction for Medical Image Segmentation under Clinical Acquisition Heterogeneity',
        authors: '',
        venue: 'CVPR（在投）',
        status: 'submitted',
        role: '第二作者',
        image: '/assets/topocmamba-preview.png?v=20260826c',
        alt: 'TopoCMamba 论文预览图',
        links: [],
        summary:
          "针对临床采集异质性引起的跨域分布偏移，研究未见域医学图像分割，重点改善 Mamba 扫描跨越解剖边界时的状态混合问题。",
        highlights: [
          "参与设计频率—拓扑传导场（FTCF）与传导门控状态扫描（CGSS），结合低频结构与高频边界信息调节状态转移，增强结构内传播、抑制跨边界混合；通过区域、边界和局部亲和性联合建模，补偿解码中的结构细节损失。",
          "在 15 个数据集、6 种医学影像模态上验证，改善异质采集条件下的边界勾画与结构完整性，并保持较好的计算效率。",
        ],
      },
      {
        title: '面向多轮心理咨询的危机识别与动态干预评估基准 / Benchmarking Crisis Recognition and Dynamic Intervention in Multi-Turn Psychological Counseling',
        authors: '',
        venue: '拟投稿至 npj Mental Health Research',
        status: 'future',
        role: '',
        image: crisisFigure.zh,
        alt: '左图为 11 类题目的数量分布，右图为 7 个模型在单句危机识别任务上的分类 F1，最高 Macro-F1 为 95.71%。',
        links: [],
        summary: '评估大模型在多轮咨询中识别危机、调整干预策略的能力。',
        highlights: [
          '评测集包含 815 道单句题（Turn）和 356 道多轮片段题（Chunk），共 11 个类别。参加单句评测的 7 个模型中，Gemini 4 Carbon 的 Macro-F1 最高，达到 95.71%。',
          '使用 SAGE 模拟来访者，在多轮对话中引入受控突发事件。通过 60 项行为锚定评分标准，评估模型如何重新核查风险、调整安全计划和作出转介决策。',
        ],
      },
    ],
    education: [
      {
        school: '中国科学技术大学',
        degree: '软件工程硕士',
        time: '2024 - 2027',
      },
      {
        school: '西南交通大学',
        degree: '人工智能本科',
        time: '2019 - 2023',
      },
    ],
  },
} satisfies Record<Lang, unknown>;

export default function Homepage({ lang }: { lang: Lang }) {
  const [preview, setPreview] = useState<ImagePreview | null>(null);
  const t = copy[lang];

  useEffect(() => {
    if (!preview) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPreview(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preview]);

  return (
    <main lang={lang}>
      <div className="site-shell">
        <aside className="profile">
          <div className="avatar" aria-label={lang === 'zh' ? '闫玉婷个人照' : 'Yuting Yan portrait'}>
            <img
              src={`${basePath}/assets/profile.png?v=20260826b`}
              alt={lang === 'zh' ? '闫玉婷' : 'Yuting Yan'}
            />
          </div>
          <h1>Yuting Yan</h1>
          <p className="hanzi">闫玉婷</p>
          <p className="role">{t.role}</p>
          <div className="contact-list">
            <a href="mailto:ytyan@mail.ustc.edu.cn">ytyan@mail.ustc.edu.cn</a>
          </div>
          <div className="language-switch" aria-label={t.languageLabel}>
            {(['en', 'zh'] as const).map((locale) => (
              <a
                key={locale}
                lang={locale}
                hrefLang={locale}
                href={localHref(locale === 'en' ? '/en/' : '/')}
                aria-current={lang === locale ? 'page' : undefined}
                className={lang === locale ? 'active' : ''}
                onClick={(event) => {
                  event.currentTarget.hash = window.location.hash;
                }}
              >
                {locale === 'en' ? 'EN' : '中文'}
              </a>
            ))}
          </div>
          <nav aria-label={lang === 'zh' ? '主页导航' : 'Homepage sections'}>
            <a href="#bio">{t.nav[0]}</a>
            <a href="#publications">{t.nav[1]}</a>
            <a href="#education">{t.nav[2]}</a>
          </nav>
        </aside>

        <div className="content">
          <section className="hero" id="bio">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.headline}</h2>
            <p>{t.bio}</p>
            <p>{t.perspective}</p>
            <p>{t.background}</p>
          </section>

          <section className="section">
            <h3>{t.researchInterests}</h3>
            <ul className="plain-list">
              {t.interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="section" id="publications">
            <h3>{t.publicationsTitle}</h3>
            <div className="publication-list">
              {t.publicationGroups.map((group) => (
                <div className="publication-group" key={group.status}>
                  <h4 className="publication-group-title">{group.label}</h4>
                  {t.publications.filter((paper) => paper.status === group.status).map((paper) => (
                <article
                  className="publication"
                  key={paper.title}
                  id={paper.status === 'future' ? 'crisis-benchmark' : paper.image === psyEvoFramework.src ? 'psyevo' : undefined}
                >
                  <div className={paper.figures ? 'publication-figures' : undefined}>
                    {(paper.figures ?? [{ src: paper.image, alt: paper.alt }]).map((figure) => (
                      <figure className="publication-figure" key={figure.src}>
                        <div className="thumb-wrap">
                          <button
                            aria-label={`${lang === 'zh' ? '放大图片' : 'Open image'}: ${figure.alt}`}
                            className="image-button"
                            onClick={() => setPreview({ alt: figure.alt, src: localHref(figure.src), title: figure.alt })}
                            type="button"
                          >
                            <img src={localHref(figure.src)} alt={figure.alt} loading="lazy" decoding="async" />
                          </button>
                        </div>
                        {paper.figures ? <figcaption>{figure.alt}</figcaption> : null}
                      </figure>
                    ))}
                  </div>
                  <div>
                    <div className="pub-meta">
                      {paper.role ? <span>{paper.role}</span> : null}
                      <span>{paper.venue}</span>
                    </div>
                    <h4>
                      {paper.title.split(' / ')[0]}
                      {paper.title.includes(' / ') ? (
                        <span className="paper-english" lang="en">{paper.title.split(' / ')[1]}</span>
                      ) : null}
                    </h4>
                    {paper.authors ? (
                      <p className="authors">{paper.authors}</p>
                    ) : null}
                    <p>
                      <span className="field-name">{t.fields[0]}</span>
                      {paper.summary}
                      {paper.highlights.length === 3 ? ' ' + paper.highlights[0] : null}
                    </p>
                    <ul>
                      {paper.highlights.slice(-2).map((item, i) => (
                        <li key={item}>
                          <span className="field-name">
                            {(paper.status === 'future' ? t.futureFields : t.fields)[i + 1]}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                    {paper.links.length > 0 ? (
                      <div className="link-row">
                        {paper.links.map((link) => (
                          <a href={localHref(link.href)} key={link.href}>
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="section" id="education">
            <h3>{t.educationTitle}</h3>
            <div className="education-list">
              {t.education.map((item) => (
                <div className="education-item" key={item.school}>
                  <div>
                    <h4>{item.school}</h4>
                    <p>{item.degree}</p>
                  </div>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>
          </section>

          <footer>{t.footer}</footer>
        </div>
      </div>

      {preview ? (
        <div
          aria-modal="true"
          className="image-modal"
          onClick={() => setPreview(null)}
          role="dialog"
        >
          <button
            aria-label={lang === 'zh' ? '关闭图片预览' : 'Close image preview'}
            className="modal-close"
            onClick={() => setPreview(null)}
            type="button"
          >
            ×
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={preview.src} alt={preview.alt} />
            <figcaption>{preview.title}</figcaption>
          </figure>
        </div>
      ) : null}
    </main>
  );
}
