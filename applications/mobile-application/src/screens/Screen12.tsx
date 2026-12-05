import { Choice, PageLink } from '../controls';
const imgComicLeaf = "./assets/086cc7be-9653-4ecb-87c8-0f6003d1c19a.png";
const imgComicLeaf1 = "./assets/1283f86e-7709-4a19-bd44-59bce31a7556.png";
const imgPaperStencilIrregularCosmicOpening = "./assets/1fd96f70-f5f4-4a5e-bb14-91f9a31ddc36.png";
const imgCombinedQuestionPanelPaper = "./assets/eff8a302-6e4c-4d19-903d-89f385511cec.svg";
const imgRadioUnselected = "./assets/12664fb4-0bb1-4519-b477-92ec9ea0c3d3.svg";
const imgGroup = "./assets/9e02353c-71b6-40ee-b745-5b9144cc38e0.svg";
const imgNextPageFoldedCorner = "./assets/43a49d14-3115-4772-8837-09262c092728.svg";
const imgPreviousPageFoldedCorner = "./assets/bbd910ec-9534-4c54-93a7-c5d4836ffe13.svg";
export default function PhoneTshirtCornerNavigationTest() {
    return (<div className="f0 f1 f2" data-node-id="2149:8852" data-name="Phone tshirt / Corner navigation test">
      <div className="f3 f4 f5 f115 f7 f8 f9 f10" data-node-id="2149:8853" style={{ backgroundImage: `url("${imgComicLeaf}"), url("${imgComicLeaf1}"), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 244, 214) 0%, rgb(255, 244, 214) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)` }} data-name="Comic leaf">
        <div className="f3 f115 f7 f8 f9 f10" data-node-id="2149:8941" style={{ backgroundImage: "linear-gradient(106.10889268497243deg, rgb(33, 31, 110) 0%, rgb(71, 31, 135) 43.846%, rgb(13, 13, 38) 76.923%)" }} data-name="Galaxy / torn-paper window">
          <img alt="" data-node-id="2149:9030" data-name="Violet nebula illustration" src="./assets/06661e8e-ca4a-49a3-8982-f0e9eedc2475.png" className="illustration-export"/>
          <div className="f3 f115 f7 f8 f9 f10" data-node-id="2149:9187" data-name="Paper stencil / irregular cosmic opening">
            <img alt="" className="f3 f16 f17 f18 f2" height="1899" src={imgPaperStencilIrregularCosmicOpening} width="877.5"/>
          </div>
        </div>
        <p className="f28 f3 f29 f30 f31 f32 f33 f34 f35 f36" data-node-id="2149:9189">
          HACKAI
        </p>
        <p className="f28 f3 f37 f38 f31 f32 f33 f39 f40 f41" data-node-id="2149:9190">
          EVENT LOGISTICS
        </p>
        <p className="f28 f3 f29 f30 f31 f32 f33 f42 f43 f44" data-node-id="2149:9191">
          YOUR KIT
        </p>
        <div className="f3 f45 f46 f47 f48 f49 f31 f50 f51 f52 f53 f44" data-node-id="2149:9192" data-name="Questions on this page">
          <div className="f3 f272 f7 f9 f55" data-node-id="2149:9193" data-name="Combined question panel / paper">
            <img alt="" className="f3 f16 f17 f18 f2" src={imgCombinedQuestionPanelPaper}/>
          </div>
          <div className="f45 f46 f47 f56 f49 f1 f57 f58" data-node-id="2149:9199" data-name="T-shirt size">
            <div className="f45 f46 f49 f1 f57 f59" data-node-id="2149:9200" data-name="Field label">
              <p className="f28 f37 f60 f32 f1 f57 f61 f62 f59" data-node-id="2149:9201">
                <span className="f63">{`T-shirt size `}</span>
                <span className="f63 f64">*</span>
              </p>
            </div>
            <p className="f28 f81 f63 f32 f1 f57 f82 f83 f58" data-node-id="2149:9203">
              T-shirts run small.
            </p>
            <div className="f45 f66 f46 f47 f56 f49 f65 f1 f57 f58" data-node-id="2149:9204" data-name="Radio options">
              <div className="f45 f46 f47 f56 f49 f1 f57 f67" data-node-id="2149:9205" data-name="Options 1">
                <Choice className="f68 f69 f70 f71 f45 f46 f56 f72 f73 f74 f1 f75 f57 f76" data-node-id="2149:9206" data-name="S" fieldKey="2149:9199" value="S" type="radio" iconClassName="f1 f57 f77" icon={<><img alt="" className="f3 f16 f17 f18 f2" src={imgRadioUnselected}/></>}><p className="f28 f37 f63 f32 f1 f57 f61 f189 f79 f80" data-node-id="2149:9208">
                    S
                  </p></Choice>
                <Choice className="f68 f69 f70 f71 f45 f46 f56 f72 f73 f74 f1 f75 f57 f76" data-node-id="2149:9210" data-name="M" fieldKey="2149:9199" value="M" type="radio" iconClassName="f1 f57 f77" icon={<><img alt="" className="f3 f16 f17 f18 f2" src={imgRadioUnselected}/></>}><p className="f28 f37 f63 f32 f1 f57 f61 f189 f79 f80" data-node-id="2149:9212">
                    M
                  </p></Choice>
                <Choice className="f68 f69 f70 f71 f45 f46 f56 f72 f73 f74 f1 f75 f57 f76" data-node-id="2149:9214" data-name="L" fieldKey="2149:9199" value="L" type="radio" iconClassName="f1 f57 f77" icon={<><img alt="" className="f3 f16 f17 f18 f2" src={imgRadioUnselected}/></>}><p className="f28 f37 f63 f32 f1 f57 f61 f189 f79 f80" data-node-id="2149:9216">
                    L
                  </p></Choice>
              </div>
              <div className="f45 f46 f47 f56 f49 f1 f57 f67" data-node-id="2149:9218" data-name="Options 2">
                <Choice className="f68 f69 f70 f71 f45 f46 f56 f72 f73 f74 f1 f75 f57 f76" data-node-id="2149:9219" data-name="XL" fieldKey="2149:9199" value="XL" type="radio" iconClassName="f1 f57 f77" icon={<><img alt="" className="f3 f16 f17 f18 f2" src={imgRadioUnselected}/></>}><p className="f28 f37 f63 f32 f1 f57 f61 f189 f79 f80" data-node-id="2149:9221">
                    XL
                  </p></Choice>
                <Choice className="f68 f69 f70 f71 f45 f46 f56 f72 f73 f74 f1 f75 f57 f76" data-node-id="2149:9223" data-name="2XL" fieldKey="2149:9199" value="2XL" type="radio" iconClassName="f1 f57 f77" icon={<><img alt="" className="f3 f16 f17 f18 f2" src={imgRadioUnselected}/></>}><p className="f28 f37 f63 f32 f1 f57 f61 f189 f79 f80" data-node-id="2149:9225">
                    2XL
                  </p></Choice>
              </div>
            </div>
          </div>
        </div>
        <div className="f3 f273 f274 f8 f275 f276" data-node-id="2149:9234" data-name="Page illustration">
          <div className="f3 f206" data-node-id="2149:9235" data-name="Group">
            <img alt="" className="f3 f16 f17 f18 f2" src={imgGroup}/>
          </div>
        </div>
        <PageLink className="f3 f16 f66 f95 f96 f142" data-node-id="2150:4303" data-name="Next page / folded corner" to="dietary-restrictions" aria-label="Next page"><img alt="" className="f3 f16 f17 f18 f2" src={imgNextPageFoldedCorner}/></PageLink>
        <div className="f3 f46 f72 f98 f99 f96 f142" data-node-id="2150:4306">
          <div className="f100 f101 f102">
            <PageLink className="f16 f66 f1 f96" data-name="Previous page / folded corner" to="your-crew" aria-label="Previous page"><img alt="" className="f3 f16 f17 f18 f2" src={imgPreviousPageFoldedCorner}/></PageLink>
          </div>
        </div>
        <div className="f3 f103 f104 f86 f71 f105 f106 f143 f108" data-node-id="2151:4200" data-name="Page counter / paper tab"/>
        <p className="f109 f28 f3 f37 f91 f110 f32 f111 f112 f113 f144 f108" data-node-id="2150:4309">
          12 / 16
        </p>
      </div>
    </div>);
}
