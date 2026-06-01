import React from 'react';
import {
  privacyPolicyIntro,
  privacyPolicySections,
  privacyPolicyDisclaimer,
  type PolicyBlock,
} from '../data/privacyPolicyContent';

const renderBlocks = (blocks: PolicyBlock[]) =>
  blocks.map((block, index) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <p key={index} className="text-gray-600 leading-relaxed mb-4">
            {block.text}
          </p>
        );
      case 'subheading':
        return (
          <h3 key={index} className="font-serif text-xl text-hv-forest mt-6 mb-3">
            {block.text}
          </h3>
        );
      case 'list':
        return (
          <ul key={index} className="list-disc pl-6 space-y-2 text-gray-600 mb-4">
            {block.items.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        );
      case 'ordered-list':
        return (
          <ol key={index} className="list-decimal pl-6 space-y-2 text-gray-600 mb-4">
            {block.items.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ol>
        );
      default:
        return null;
    }
  });

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-hv-cream min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl text-hv-forest mb-6">
            {privacyPolicyIntro.title}
          </h1>
          <div className="h-1 w-24 bg-hv-copper mx-auto" />
        </header>

        <div className="bg-white rounded-3xl shadow-lg border border-hv-sage/20 p-8 md:p-12">
            {privacyPolicyIntro.paragraphs.map((text) => (
              <p key={text.slice(0, 40)} className="text-gray-600 leading-relaxed mb-4">
                {text}
              </p>
            ))}

            <hr className="my-10 border-hv-sage/30" />

            {privacyPolicySections.map((section) => (
              <section key={section.title} className="mb-10 last:mb-0">
                <h2 className="font-serif text-2xl md:text-3xl text-hv-forest mb-4">
                  {section.title}
                </h2>
                {renderBlocks(section.blocks)}
                {section.subsections?.map((subsection) => (
                  <div key={subsection.title} className="ml-0 md:ml-2 mt-6">
                    <h3 className="font-serif text-xl text-hv-forest mb-3">
                      {subsection.title}
                    </h3>
                    {renderBlocks(subsection.blocks)}
                  </div>
                ))}
                <hr className="mt-10 border-hv-sage/30" />
              </section>
            ))}

            <section className="mt-8">
              <h2 className="font-serif text-2xl text-hv-forest mb-4">Disclaimer</h2>
              <p className="text-gray-500 text-sm leading-relaxed italic">
                {privacyPolicyDisclaimer}
              </p>
            </section>
        </div>
      </div>
    </div>
  );
};
