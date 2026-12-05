import { TextField, PageLink } from '../controls';
const imgComicLeaf = "./assets/086cc7be-9653-4ecb-87c8-0f6003d1c19a.png";
const imgComicLeaf1 = "./assets/1283f86e-7709-4a19-bd44-59bce31a7556.png";
const imgPaperStencilIrregularCosmicOpening = "./assets/1987f625-2d9f-4875-8664-afe6b03385f0.png";
const imgColorfulGalaxyTealOrbitalField = "./assets/e014eda1-9314-4556-a68d-1cee420c76e4.svg";
const imgCombinedQuestionPanelPaper = "./assets/eb28d25b-e550-4339-ac93-0b1d178c8e05.svg";
const imgGroup = "./assets/098857d8-3037-4e10-ba5f-be1cf9e574a2.svg";
const imgNextPageFoldedCorner = "./assets/d26c1955-81ce-4aee-956a-af16080d95f1.svg";
const imgPreviousPageFoldedCorner = "./assets/bf1433bf-c393-456f-b798-27f66a3cfc5e.svg";
export default function PhoneFrq3CornerNavigationTest() {
    return (<div className="f0 f1 f2" data-node-id="2149:8138" data-name="Phone frq3 / Corner navigation test">
      <div className="f3 f4 f5 f115 f7 f8 f9 f10" data-node-id="2149:8139" style={{ backgroundImage: `url("${imgComicLeaf}"), url("${imgComicLeaf1}"), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)` }} data-name="Comic leaf">
        <div className="f3 f115 f7 f8 f9 f10" data-node-id="2149:8227" style={{ backgroundImage: "linear-gradient(106.10889268497243deg, rgb(33, 31, 110) 0%, rgb(71, 31, 135) 43.846%, rgb(13, 13, 38) 76.923%)" }} data-name="Galaxy / torn-paper window">
          <div className="f3 f46 f116 f72 f98 f253 f118 f119" data-node-id="2149:8316">
            <div className="f101 f120">
              <div className="f121 f1 f123" data-name="Colorful galaxy / Teal orbital field">
                <img alt="" className="f3 f16 f17 f18 f2" src={imgColorfulGalaxyTealOrbitalField}/>
              </div>
            </div>
          </div>
          <div className="f3 f115 f7 f8 f9 f10" data-node-id="2149:8411" data-name="Paper stencil / irregular cosmic opening">
            <img alt="" className="f3 f16 f17 f18 f2" height="1899" src={imgPaperStencilIrregularCosmicOpening} width="877.5"/>
          </div>
        </div>
        <p className="f28 f3 f29 f30 f31 f32 f33 f34 f35 f36" data-node-id="2149:8413">
          HACKAI
        </p>
        <p className="f28 f3 f37 f38 f31 f32 f33 f39 f40 f41" data-node-id="2149:8414">
          SHORT ANSWERS
        </p>
        <p className="f28 f3 f29 f30 f31 f32 f33 f42 f43 f44" data-node-id="2149:8415">
          WHATS YOUR SUPERPOWER
        </p>
        <div className="f3 f45 f46 f47 f48 f49 f31 f50 f51 f52 f53 f44" data-node-id="2149:8416" data-name="Questions on this page">
          <div className="f3 f254 f7 f9 f55" data-node-id="2149:8417" data-name="Combined question panel / paper">
            <img alt="" className="f3 f16 f17 f18 f2" src={imgCombinedQuestionPanelPaper}/>
          </div>
          <div className="f45 f46 f47 f56 f49 f1 f57 f58" data-node-id="2149:8423" data-name="What’s one cool project you’ve built?">
            <div className="f45 f46 f72 f1 f57 f59" data-node-id="2149:8424" data-name="Label">
              <p className="f28 f37 f60 f32 f1 f57 f61 f62 f59" data-node-id="2149:8425">
                <span className="f63">{`What’s one cool project you’ve built? `}</span>
                <span className="f63 f64">*</span>
              </p>
            </div>
            <TextField className="f68 f138 f139 f71 f45 f140 f46 f47 f49 f141 f65 f1 f75 f57 f58" data-node-id="2149:8427" data-name="Long answer" fieldKey="2149:8423" label="What’s one cool project you’ve built?" kind="textarea" placeholder="Describe what you made, your role, and what you learned." controlClassName="f28 f37 f63 f32 f1 f57 f61 f78 f67"/>
          </div>
        </div>
        <div className="f3 f255 f256 f8 f257 f258" data-node-id="2149:8436" data-name="Page illustration">
          <div className="f3 f206" data-node-id="2149:8437" data-name="Group">
            <img alt="" className="f3 f16 f17 f18 f2" src={imgGroup}/>
          </div>
        </div>
        <PageLink className="f3 f16 f66 f95 f96 f142" data-node-id="2150:4289" data-name="Next page / folded corner" to="your-crew" aria-label="Next page"><img alt="" className="f3 f16 f17 f18 f2" src={imgNextPageFoldedCorner}/></PageLink>
        <div className="f3 f46 f72 f98 f99 f96 f142" data-node-id="2150:4292">
          <div className="f100 f101 f102">
            <PageLink className="f16 f66 f1 f96" data-name="Previous page / folded corner" to="ai-interests" aria-label="Previous page"><img alt="" className="f3 f16 f17 f18 f2" src={imgPreviousPageFoldedCorner}/></PageLink>
          </div>
        </div>
        <div className="f3 f103 f104 f86 f71 f105 f106 f143 f108" data-node-id="2151:4198" data-name="Page counter / paper tab"/>
        <p className="f109 f28 f3 f37 f91 f110 f32 f111 f112 f113 f144 f108" data-node-id="2150:4295">
          10 / 16
        </p>
      </div>
    </div>);
}
