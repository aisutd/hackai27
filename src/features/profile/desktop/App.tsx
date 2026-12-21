"use client";

import { useEffect, useRef, useState } from 'react';
import { useProfileTitleMotion } from '../useProfileTitleMotion';
import { useProfileUser } from '../useProfileUser';
import { SignedInAs } from '../SignedInAs';
const imgQrEventCheckInPass = "/assets/profile/desktop/da2c33da-395a-4539-8986-bb9951c575b6.png";
const imgQrEventCheckInPass1 = "/assets/profile/desktop/e333eb25-bf06-4b07-b272-06017b00200f.png";
const imgGroup = "/assets/profile/desktop/69fc23e0-62e1-4908-aa19-2aa9dd885ae4.svg";
const imgDemoQrDemoHackai = "/assets/profile/desktop/47f800e6-7a60-4214-8878-bfb7985f8e43.svg";
const imgTicketPerforation = "/assets/profile/desktop/9968501c-8919-401c-8775-6dad95aae632.svg";
const imgSpeechBubblePaperTail = "/assets/profile/desktop/49fb9813-ad9a-40be-8b07-6497b9313f30.svg";
const imgSpeechBubblePaperTail1 = "/assets/profile/desktop/387553a9-4641-48ba-8ba4-9cb476474f28.svg";
const imgSpeechBubblePaperTail2 = "/assets/profile/desktop/257c48b4-0a8b-421c-9ef0-07967a3ac686.svg";
const imgGroup2 = "/assets/profile/desktop/2273a084-05b8-4acc-acc7-706efe45b07b.svg";
const imgLine = "/assets/profile/desktop/6812443b-243c-47c0-948d-e98c9f62841c.svg";
const imgLine1 = "/assets/profile/desktop/6b69bae3-9ce6-4338-b298-dc5aae94961d.svg";

type ProfileReadOnlyFieldProps = {
  className?: string;
  label?: string;
  value?: string;
};

function ProfileReadOnlyField({ className, label = "Label", value = "Value" }: ProfileReadOnlyFieldProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[5px] items-start relative w-[300px]"} data-node-id="2163:4188" data-name="Profile / read-only field">
      <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#5a5069] text-[15px] w-full" data-node-id="2163:4189">
        {label}
      </p>
      <div className="bg-white border border-[#b5a6c7] border-solid content-stretch flex flex-col h-[52px] items-start overflow-clip p-[12px] relative rounded-[3px] shrink-0 w-full" data-node-id="2168:4344" data-name="Read-only text box">
        <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#81768d] text-[18px] w-full" data-node-id="2163:4190">
          {value}
        </p>
      </div>
    </div>
  );
}

function ProfileSubmittedResponseArea({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative w-[336px]"} data-node-id="2168:4345" data-name="Profile / submitted response area">
      <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#81768d] text-[18px] w-full" data-node-id="2168:4346">
        Your submitted response
      </p>
    </div>
  );
}

function ProfileDesign() {
  const profile = useProfileUser();
  return (
    <div className="bg-[#0b0812] relative size-full" data-node-id="2163:4192" data-name="Profile / New landing style / Desktop">
      <div className="space-background" aria-hidden="true" />
      <div className="absolute content-stretch flex flex-col gap-[36px] items-start left-[120px] overflow-clip top-[28px] w-[1200px]" data-node-id="2163:4280" data-name="Profile content">

        <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 w-[1200px]" data-node-id="2163:4284" data-name="Page introduction">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[1200px]" data-node-id="2163:4285">
            ISSUE 01 / YOUR HACKAI IDENTITY
          </p>
          <SignedInAs email={profile.email} />
          <div data-profile-title="cutout" role="heading" aria-level={2} aria-label="YOUR PROFILE" className="content-stretch flex gap-[4px] items-center overflow-clip py-[5px] relative shrink-0" data-node-id="2163:4286" data-name="Cutout heading / YOUR PROFILE">
            <div className="flex h-[70.443px] items-center justify-center relative shrink-0 w-[48.148px]" data-node-id="2163:4287">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4288">
                    Y
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4289">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4290">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4291">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[62px] text-white whitespace-nowrap" data-node-id="2163:4292">
                    U
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[70.443px] items-center justify-center relative shrink-0 w-[48.148px]" data-node-id="2163:4293">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[62px] text-white whitespace-nowrap" data-node-id="2163:4294">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[4px] relative shrink-0 w-[18.6px]" data-node-id="2163:4295" data-name="Rectangle" />
            <div className="flex h-[70.443px] items-center justify-center relative shrink-0 w-[48.148px]" data-node-id="2163:4296">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4297">
                    P
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4298">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4299">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4300">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[62px] text-white whitespace-nowrap" data-node-id="2163:4301">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[70.443px] items-center justify-center relative shrink-0 w-[48.148px]" data-node-id="2163:4302">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[62px] text-white whitespace-nowrap" data-node-id="2163:4303">
                    F
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[70.443px] items-center justify-center relative shrink-0 w-[48.148px]" data-node-id="2163:4304">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4305">
                    I
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4306">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[62px] whitespace-nowrap" data-node-id="2163:4307">
                    L
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[69.716px] items-center justify-center relative shrink-0 w-[46.993px]" data-node-id="2163:4308">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[68.2px] items-center justify-center overflow-clip relative w-[44.64px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[62px] text-white whitespace-nowrap" data-node-id="2163:4309">
                    E
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-comic-columns">
          <div className="profile-comic-column"><div className="bg-[#9e2716] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[32px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[744px]" data-node-id="2163:4311" data-name="Hero / identity">
            <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[680px]" data-node-id="2163:4312">
              HERO FILE / APPLICATION ACCEPTED
            </p>
            <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[84px] text-white w-[680px]" data-node-id="2163:4313">
              NAME
            </p>
            <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#f8f1dc] text-[25px] w-[680px]" data-node-id="2163:4314">
              Major · Academic year
            </p>
            <div className="bg-[#f5cf1f] content-stretch flex flex-col items-start overflow-clip pl-[16px] py-[12px] relative shrink-0 w-[680px]" data-node-id="2163:4316" data-name="Accepted stamp">
              <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[45px] w-[648px]" data-node-id="2163:4317">
                YOU’RE IN!
              </p>
            </div>
            <p className="[word-break:break-word] design-font-7 font-extrabold leading-[normal] relative shrink-0 text-[#f8f1dc] text-[34px] w-[680px]" data-node-id="2163:4318" style={{ fontVariationSettings: '"BNCE" 0, "INFM" 0, "SPAC" 0' }}>
              Your next chapter starts here.
            </p>
            <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#f8f1dc] text-[18px] w-[680px]" data-node-id="2163:4319">
              Your pass, your details, your story. All in one place.
            </p>
          </div>
<div className="bg-[#f8f1dc] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[28px] relative shadow-[7px_8px_0px_0px_#0b0812] shrink-0 w-[744px]" data-node-id="2163:4340" data-name="Personal information">
            <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[688px]" data-node-id="2169:4357" data-name="Printed caption stamp">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[674px]" data-node-id="2163:4341">
                01 / THE PERSON BEHIND THE PASS
              </p>
            </div>
            <p data-profile-title="text" role="heading" aria-level={2} aria-label="PERSONAL INFO" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[40px] w-[688px]" data-node-id="2163:4342">
              PERSONAL INFO
            </p>
            <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4343" data-name="Read-only fields">
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4344" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="First name" value={profile.firstName} />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Last name" value={profile.lastName} />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4353" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Preferred name" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Phone number" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4362" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Personal email" value={profile.personalEmail} />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="UTD email" value={profile.utdEmail} />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4371" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="UTD NetID" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="School" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4380" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Major" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Degree" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4389" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Academic year" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Discord" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[688px]" data-node-id="2163:4398" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Race" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[332px]" label="Gender" value="Not provided" />
              </div>
            </div>
            <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[14px] w-[688px]" data-node-id="2163:4407">
              Details from your submitted application · View only
            </p>
          </div></div>
          <div className="profile-comic-column"><div className="border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[432px]" data-node-id="2163:4320" data-name="QR / event check-in pass">
            <div aria-hidden className="absolute inset-0 pointer-events-none">
              <div className="absolute bg-[#f8f1dc] inset-0" />
              <div className="absolute bg-size-[21.99999988079071px_21.99999988079071px] bg-top-left inset-0 opacity-23" style={{ backgroundImage: `url("${imgQrEventCheckInPass}"), url("${imgQrEventCheckInPass1}")` }} />
            </div>
            <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-[384px]" data-node-id="2163:4321" data-name="Pass heading">
              <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[299px]" data-node-id="2169:4356" data-name="Printed caption stamp">
                <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[285px]" data-node-id="2163:4322">
                  ADMIT ONE HERO
                </p>
              </div>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[19px] w-[75px]" data-node-id="2163:4323">
                2027
              </p>
            </div>
            <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[38px] w-[384px]" data-node-id="2163:4324">
              YOUR PORTAL PASS
            </p>
            <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[17px] w-[384px]" data-node-id="2163:4325">
              Show this code at event check-in.
            </p>
            <div className="bg-white content-stretch flex flex-col items-center overflow-clip py-[12px] relative shrink-0 w-[384px]" data-node-id="2163:4326" data-name="QR quiet zone">
              <div className="relative shrink-0 size-[208px]" data-node-id="2163:4327" data-name="Demo QR / DEMO-HACKAI">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDemoQrDemoHackai} />
              </div>
            </div>
            <div className="h-0 relative shrink-0 w-[384px]" data-node-id="2163:4330" data-name="Ticket perforation">
              <div className="absolute inset-[-1px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgTicketPerforation} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[12px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0b0812] w-[384px]" data-node-id="2163:4331" data-name="Pass details">
              <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-[186px]" data-node-id="2163:4332" data-name="Event date">
                <p className="design-font-3 relative shrink-0 text-[10px] w-[186px]" data-node-id="2163:4333">
                  DATE
                </p>
                <p className="design-font-1 relative shrink-0 text-[20px] w-[186px]" data-node-id="2163:4334">
                  FEB 20–21
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0 w-[186px]" data-node-id="2163:4335" data-name="Event place">
                <p className="design-font-3 relative shrink-0 text-[10px] w-[186px]" data-node-id="2163:4336">
                  LOCATION
                </p>
                <p className="design-font-1 relative shrink-0 text-[20px] w-[186px]" data-node-id="2163:4337">
                  UT DALLAS
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[11px] w-[384px]" data-node-id="2163:4338">
              USE FOR CHECKING IN, FOOD, EVENTS, ETC...
            </p>
            <div className="absolute border-[#0b0812] border-[1.5px] border-dashed h-[559px] left-[9px] top-[9px] w-[408px]" data-node-id="2169:4350" data-name="Clip & save / coupon border" />
          </div>
<div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[432px]" data-node-id="2163:4408" data-name="Documents and links">
            <div className="bg-[#f5cf1f] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[28px] relative shadow-[7px_8px_0px_0px_rgba(0,0,0,0.56)] shrink-0 w-[432px]" data-node-id="2163:4409" data-name="Résumé on file">
              <div className="bg-[#0b0812] content-stretch flex items-start overflow-clip px-[7px] py-[5px] relative shrink-0 w-[376px]" data-node-id="2169:4358" data-name="Printed caption stamp">
                <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[362px]" data-node-id="2163:4410">
                  02 / THE PAPER TRAIL
                </p>
              </div>
              <p data-profile-title="text" role="heading" aria-level={2} aria-label="RÉSUMÉ" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[34px] w-[376px]" data-node-id="2163:4411">
                RÉSUMÉ
              </p>
              <div className="[word-break:break-word] content-stretch flex gap-[12px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#0b0812] w-[376px]" data-node-id="2163:4412" data-name="File">
                <p className="design-font-2 relative shrink-0 text-[26px] w-[56px]" data-node-id="2163:4413">
                  PDF
                </p>
                <div className="content-stretch flex flex-col gap-[3px] items-start overflow-clip relative shrink-0 w-[308px]" data-node-id="2163:4414" data-name="Document">
                  <p className="design-font-0 relative shrink-0 text-[22px] w-[308px]" data-node-id="2163:4415">
                    Resume.pdf
                  </p>
                  <p className="design-font-1 relative shrink-0 text-[15px] w-[308px]" data-node-id="2163:4416">
                    Submitted with your application
                  </p>
                </div>
              </div>
              <button type="button" className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[17px] w-[376px]" data-node-id="2163:4417">
                VIEW RÉSUMÉ
              </button>
              <div className="absolute border-[#0b0812] border-[1.5px] border-dashed h-[243px] left-[9px] top-[9px] w-[408px]" data-node-id="2169:4351" data-name="Clip & save / coupon border" />
            </div>
            <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[28px] relative shadow-[7px_8px_0px_0px_#1f6fff] shrink-0 w-[432px]" data-node-id="2163:4418" data-name="Links">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[376px]" data-node-id="2163:4419">
                03 / ELSEWHERE IN THE MULTIVERSE
              </p>
              <p data-profile-title="text" role="heading" aria-level={2} aria-label="FIND ME HERE" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[34px] w-[376px]" data-node-id="2163:4420">
                FIND ME HERE
              </p>
              <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[376px]" data-node-id="2163:4421" data-name="Read-only fields">
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[376px]" data-node-id="2163:4422" data-name="Field row">
                  <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[376px]" label="LinkedIn" value="Not provided" />
                </div>
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[376px]" data-node-id="2163:4427" data-name="Field row">
                  <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[376px]" label="GitHub" value="Not provided" />
                </div>
                <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[376px]" data-node-id="2163:4432" data-name="Field row">
                  <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[376px]" label="Portfolio" value="Not provided" />
                </div>
              </div>
              <div className="absolute border border-[#0b0812] border-solid h-[425px] left-[6px] opacity-55 top-[6px] w-[414px]" data-node-id="2171:4350" data-name="Printed inset / double ink border" />
            </div>
          </div></div>
        </div>
        <div className="content-stretch flex flex-col gap-[22px] items-start relative shrink-0 w-[1200px]" data-node-id="2163:4437" data-name="Submitted application answers">
          <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#f5cf1f] text-[10px] w-[1200px]" data-node-id="2163:4438">
            04 / PREVIOUSLY, IN YOUR APPLICATION…
          </p>
          <div data-profile-title="cutout" role="heading" aria-level={2} aria-label="YOUR STORY" className="content-stretch flex gap-[4px] items-center overflow-clip py-[5px] relative shrink-0" data-node-id="2163:4439" data-name="Cutout heading / YOUR STORY">
            <div className="flex h-[47.719px] items-center justify-center relative shrink-0 w-[32.616px]" data-node-id="2163:4440">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[42px] whitespace-nowrap" data-node-id="2163:4441">
                    Y
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.227px] items-center justify-center relative shrink-0 w-[31.834px]" data-node-id="2163:4442">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[42px] whitespace-nowrap" data-node-id="2163:4443">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.227px] items-center justify-center relative shrink-0 w-[31.834px]" data-node-id="2163:4444">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[42px] text-white whitespace-nowrap" data-node-id="2163:4445">
                    U
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.719px] items-center justify-center relative shrink-0 w-[32.616px]" data-node-id="2163:4446">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[42px] text-white whitespace-nowrap" data-node-id="2163:4447">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[4px] relative shrink-0 w-[12.6px]" data-node-id="2163:4448" data-name="Rectangle" />
            <div className="flex h-[47.719px] items-center justify-center relative shrink-0 w-[32.616px]" data-node-id="2163:4449">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[42px] whitespace-nowrap" data-node-id="2163:4450">
                    S
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.227px] items-center justify-center relative shrink-0 w-[31.834px]" data-node-id="2163:4451">
              <div className="-rotate-2 flex-none">
                <div className="bg-[#f5cf1f] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-5 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[42px] whitespace-nowrap" data-node-id="2163:4452">
                    T
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.227px] items-center justify-center relative shrink-0 w-[31.834px]" data-node-id="2163:4453">
              <div className="flex-none rotate-2">
                <div className="bg-[#9e2716] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[42px] text-white whitespace-nowrap" data-node-id="2163:4454">
                    O
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.719px] items-center justify-center relative shrink-0 w-[32.616px]" data-node-id="2163:4455">
              <div className="-rotate-3 flex-none">
                <div className="bg-[#1f6fff] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-6 leading-[normal] not-italic relative shrink-0 text-[42px] text-white whitespace-nowrap" data-node-id="2163:4456">
                    R
                  </p>
                </div>
              </div>
            </div>
            <div className="flex h-[47.719px] items-center justify-center relative shrink-0 w-[32.616px]" data-node-id="2163:4457">
              <div className="flex-none rotate-3">
                <div className="bg-[#f8f1dc] content-stretch flex flex-col h-[46.2px] items-center justify-center overflow-clip relative w-[30.24px]" data-name="Paper letter">
                  <p className="[word-break:break-word] design-font-4 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[42px] whitespace-nowrap" data-node-id="2163:4458">
                    Y
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[24px] items-start pb-[42px] relative shrink-0 w-[1200px]" data-node-id="2163:4459" data-name="Speech answers">
            <div className="bg-[#f5cf1f] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[384px]" data-node-id="2163:4460" data-name="Submitted answer / 1">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[336px]" data-node-id="2163:4461">
                01 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[336px]" data-node-id="2163:4462">
                What brings you to HackAI? What would participating in HackAI mean to you?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[336px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[336px]" data-node-id="2163:4464">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.5%+2.97px)_calc(81.77%+1.91px)_calc(-8.73%-3.52px)_calc(7.29%-2.56px)]" data-node-id="2165:4344" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-4.02%_-3.57%_-4.02%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail} />
                </div>
              </div>
            </div>
            <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[384px]" data-node-id="2163:4465" data-name="Submitted answer / 2">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[336px]" data-node-id="2163:4466">
                02 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[336px]" data-node-id="2163:4467">
                What interests you about AI?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[336px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[336px]" data-node-id="2163:4469">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.39%+2.96px)_calc(81.77%+1.91px)_calc(-8.62%-3.52px)_calc(7.29%-2.56px)]" data-node-id="2165:4345" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-4.96%_-3.57%_-4.96%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail1} />
                </div>
              </div>
            </div>
            <div className="bg-[#f5d6c3] border-3 border-[#0b0812] border-solid content-stretch drop-shadow-[7px_8px_0px_rgba(0,0,0,0.56)] flex flex-col gap-[22px] items-start p-[24px] relative shrink-0 w-[384px]" data-node-id="2163:4470" data-name="Submitted answer / 3">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[10px] w-[336px]" data-node-id="2163:4471">
                03 / SUBMITTED ANSWER
              </p>
              <p className="[word-break:break-word] design-font-0 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[24px] w-[336px]" data-node-id="2163:4472">
                What’s one cool project you’ve built?
              </p>
              <ProfileSubmittedResponseArea className="bg-white border border-[#9f93af] border-solid content-stretch flex flex-col h-[140px] items-start p-[16px] relative shrink-0 w-[336px]" />
              <p className="[word-break:break-word] design-font-1 leading-[normal] not-italic relative shrink-0 text-[#675c73] text-[13px] w-[336px]" data-node-id="2163:4474">
                Read-only response
              </p>
              <div className="absolute inset-[calc(99.45%+2.97px)_calc(81.77%+1.91px)_calc(-7.54%-3.45px)_calc(7.29%-2.56px)]" data-node-id="2165:4346" data-name="Speech bubble / paper tail">
                <div className="absolute inset-[-5.07%_-3.57%_-5.07%_0]">
                  <img alt="" className="block max-w-none size-full" src={imgSpeechBubblePaperTail2} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[1200px]" data-node-id="2163:4475" data-name="Experience and logistics">
          <div className="bg-[#dacdff] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_#f5cf1f] shrink-0 w-[588px]" data-node-id="2163:4476" data-name="Experience">
            <div className="absolute h-[85px] left-[449px] overflow-clip top-[3px] w-[130px]" data-node-id="2171:4352" data-name="Screen print / hatch corner">
              <div className="absolute inset-[0_-51.54%_0_-46.15%]" data-node-id="2171:4353" data-name="Group">
                <div className="absolute inset-[-1.07%_-0.46%]">
                  <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                </div>
              </div>
            </div>
            <div className="bg-[#1f6fff] content-stretch flex items-start overflow-clip px-[8px] py-[5px] relative shrink-0" data-node-id="2171:4371" data-name="Power file / printed label">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[8px] text-white whitespace-nowrap" data-node-id="2171:4372">
                FIELD NOTES / ON FILE
              </p>
            </div>
            <p data-profile-title="text" role="heading" aria-level={2} aria-label="YOUR SUPERPOWERS" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[36px] w-[540px]" data-node-id="2163:4477">
              YOUR SUPERPOWERS
            </p>
            <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4478" data-name="Read-only fields">
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4479" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[540px]" label="AI experience" value="Not provided" />
              </div>
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4484" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[540px]" label="Hackathons attended" value="Not provided" />
              </div>
              <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4489" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[540px]" label="Looking for internships or jobs?" value="Not provided" />
              </div>
            </div>
          </div>
          <div className="bg-[#f8f1dc] border-3 border-[#0b0812] border-solid content-stretch flex flex-col gap-[22px] items-start overflow-clip p-[24px] relative shadow-[7px_8px_0px_0px_#6a2bd9] shrink-0 w-[588px]" data-node-id="2163:4494" data-name="Event logistics">
            <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2171:4394" data-name="Mission / newspaper masthead">
              <p className="[word-break:break-word] design-font-3 leading-[normal] not-italic relative shrink-0 text-[#9e2716] text-[8px] whitespace-nowrap" data-node-id="2171:4395">
                EVENT FILE / VOL. 2027
              </p>
              <div className="h-0 relative shrink-0 w-[540px]" data-node-id="2171:4396" data-name="Line">
                <div className="absolute inset-[-2px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine} />
                </div>
              </div>
            </div>
            <p data-profile-title="text" role="heading" aria-level={2} aria-label="MISSION DETAILS" className="[word-break:break-word] design-font-2 leading-[normal] not-italic relative shrink-0 text-[#0b0812] text-[36px] w-[540px]" data-node-id="2163:4495">
              MISSION DETAILS
            </p>
            <div className="content-stretch flex flex-col gap-[22px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4496" data-name="Read-only fields">
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4497" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="Team" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="T-shirt size" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4506" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="Dietary restrictions" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="How you found us" value="Not provided" />
              </div>
              <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-[540px]" data-node-id="2163:4515" data-name="Field row">
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="Workshop topics" value="Not provided" />
                <ProfileReadOnlyField className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[258px]" label="Anything else" value="Not provided" />
              </div>
            </div>
            <div className="absolute bg-[#1f6fff] h-[52px] left-[572px] top-[6px] w-[4px]" data-node-id="2171:4397" data-name="Issue stripe / blue ink" />
          </div>
        </div>
        <div className="h-0 relative shrink-0 w-[1200px]" data-node-id="2163:4524" data-name="Line">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine1} />
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[16px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#f5cf1f] w-[1200px]" data-node-id="2163:4525" data-name="Footer">
          <p className="design-font-2 relative shrink-0 text-[23px] w-[830px]" data-node-id="2163:4526">
            HACKAI / 2027
          </p>
          <p className="design-font-8 relative shrink-0 text-[15px] text-right w-[354px]" data-node-id="2169:4354">
            TO BE CONTINUED...
          </p>
        </div>
      </div>
    </div>
  );
}
export default function App() {
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(3011.162109375);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  useProfileTitleMotion(canvasRef);

  useEffect(() => {
    const stage = stageRef.current;
    const container = stage?.parentElement ?? stage;
    const content = canvasRef.current?.querySelector<HTMLElement>(
      '[data-name="Profile content"]',
    );

    const measure = () => {
      const width = container?.clientWidth || window.innerWidth;
      if (width > 0) {
        setScale(width / 1440);
      }
      if (content) {
        setHeight(content.offsetTop + content.offsetHeight + 32);
      }
    };

    const resizeObserver = new ResizeObserver(measure);
    if (container) resizeObserver.observe(container);
    if (content) resizeObserver.observe(content);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      window.removeEventListener("resize", measure);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="profile-stage"
      style={{ width: 1440 * scale, height: height * scale }}
    >
      <div
        ref={canvasRef}
        className="profile-canvas"
        style={{
          width: 1440,
          height,
          transform: `scale(${scale})`,
        }}
      >
        <ProfileDesign />
      </div>
    </div>
  );
}
