import { FilePicker } from '../controls';
const imgCutPaperInkSilhouette = "./assets/39ed07d6-9bdf-41bd-91f3-7aee0c3198ea.svg";
const imgCutOutTitleTab = "./assets/a19c3439-524b-425e-9414-3542b0c96534.svg";
export default function YourResume() {
    return (<div className="d2 d3" data-node-id="2108:7055" data-name="YOUR RÉSUMÉ">
      <div className="d4 d385 d290 d291 d367" data-node-id="2108:7056" data-name="Cut paper / ink silhouette">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutPaperInkSilhouette}/>
      </div>
      <div className="d4 d53 d10 d54 d194 d56 d369 d370 d197" data-node-id="2108:7063" data-name="Résumé">
        <div className="d53 d10 d56 d2 d64 d197" data-node-id="2108:7064" data-name="Field label">
          <p className="d65 d110 d198 d69 d2 d64 d199 d200 d197" data-node-id="2108:7065">
            <span className="d201">{`Résumé `}</span>
            <span className="d201 d202">*</span>
          </p>
        </div>
        <p className="d65 d203 d204 d69 d2 d64 d205 d206 d197" data-node-id="2108:7067">
          Your résumé will only be shared with organizers and industry partners.
        </p>
        <FilePicker className="d100 d386 d387 d78 d53 d10 d381 d388 d12 d389 d2 d64 d197" data-node-id="2108:7068" data-name="File upload / no file attached" buttonClassName="d390 d251 d209 d78 d53 d10 d391 d12 d13 d2 d64 d392" buttonTextClassName="d65 d66 d393 d69 d2 d64 d259 d394 d395 d74" filenameClassName="d65 d110 d214 d69 d2 d64 d199 d300 d74"/>
      </div>
      <div className="d4 d311 d312 d313 d396" data-node-id="2108:7072" data-name="Cut-out title tab">
        <img alt="" className="d4 d31 d23 d32 d3" src={imgCutOutTitleTab}/>
      </div>
      <p className="d65 d4 d66 d377 d315 d69 d86 d112 d317 d74" data-node-id="2108:7074">
        YOUR RÉSUMÉ
      </p>
    </div>);
}
