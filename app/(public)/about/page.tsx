'use client';

import { useLanguage } from '@/lib/context/language-context';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Award, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: Award,
      title_en: 'Quality',
      title_ar: 'الجودة',
      desc_en: 'We are committed to delivering the highest quality products and services',
      desc_ar: 'نحن ملتزمون بتقديم أعلى جودة من المنتجات والخدمات',
    },
    {
      icon: CheckCircle,
      title_en: 'Integrity',
      title_ar: 'النزاهة',
      desc_en: 'We conduct our business with honesty and transparency',
      desc_ar: 'نقوم بأعمالنا بصدق وشفافية',
    },
    {
      icon: Target,
      title_en: 'Innovation',
      title_ar: 'الابتكار',
      desc_en: 'We continuously seek innovative solutions for our clients',
      desc_ar: 'نسعى باستمرار للحصول على حلول مبتكرة لعملائنا',
    },
  ];

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t('About SIETCO', 'عن سيتكو')}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t(
                'SIETCO is a leading provider of industrial equipment and engineering solutions, dedicated to serving businesses across various industries. With years of experience and a commitment to excellence, we deliver innovative solutions tailored to meet the unique needs of our clients.',
                'سيتكو هي مزود رائد للمعدات الصناعية والحلول الهندسية، مكرسة لخدمة الشركات عبر مختلف الصناعات. مع سنوات من الخبرة والالتزام بالتميز، نقدم حلولاً مبتكرة مصممة لتلبية الاحتياجات الفريدة لعملائنا.'
              )}
            </p>
          </section>

          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Target className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold">
                      {t('Our Mission', 'مهمتنا')}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(
                      'To provide innovative industrial solutions that enhance operational efficiency and drive business success for our clients across the region.',
                      'تقديم حلول صناعية مبتكرة تعزز الكفاءة التشغيلية وتدفع نجاح الأعمال لعملائنا في جميع أنحاء المنطقة.'
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-secondary/10">
                      <Eye className="h-8 w-8 text-secondary" />
                    </div>
                    <h2 className="text-2xl font-bold">
                      {t('Our Vision', 'رؤيتنا')}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(
                      'To be the most trusted partner in industrial solutions, recognized for our commitment to quality, innovation, and customer satisfaction.',
                      'أن نكون الشريك الأكثر ثقة في الحلول الصناعية، معترف بنا لالتزامنا بالجودة والابتكار ورضا العملاء.'
                    )}
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">
              {t('Our Values', 'قيمنا')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <Card key={idx}>
                    <CardContent className="p-6 text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-4">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {t(value.title_en, value.title_ar)}
                      </h3>
                      <p className="text-muted-foreground">
                        {t(value.desc_en, value.desc_ar)}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-6">
              {t('Our Capabilities', 'قدراتنا')}
            </h2>
            <Card>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {t(
                        'Comprehensive range of industrial equipment and solutions',
                        'مجموعة شاملة من المعدات والحلول الصناعية'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {t(
                        'Expert technical support and consultation services',
                        'خدمات الدعم الفني والاستشارات المتخصصة'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {t(
                        'Customized solutions tailored to client requirements',
                        'حلول مخصصة مصممة حسب متطلبات العميل'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {t(
                        'Certified products meeting international standards',
                        'منتجات معتمدة تلبي المعايير الدولية'
                      )}
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  );
}
