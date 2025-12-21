import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Target, AlertCircle, CheckCircle, Brain, Zap, BarChart3, Users, Lightbulb, Building2, Briefcase, Cpu, Shield, Clock, Award } from 'lucide-react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function HCLTechAnalystReport() {
  const [, setLocation] = useLocation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation('/company/HCLTECH')}
            className="mb-4 hover:bg-primary/10"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Company
          </Button>

          <div className="glass rounded-xl p-8 mb-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold neon-text mb-2">HCL Technologies Limited</h1>
                <p className="text-lg text-muted-foreground">Deep Dive Equity Research Report • November 28, 2025</p>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-300 px-4 py-2 text-base">
                ACCUMULATE
              </Badge>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Current Price</p>
                <p className="text-2xl font-bold text-primary">₹1,629</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Target (12M)</p>
                <p className="text-2xl font-bold text-emerald-400">₹1,915</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Market Cap</p>
                <p className="text-2xl font-bold">₹4.42T</p>
              </div>
              <div className="glass rounded-lg p-4">
                <p className="text-sm text-muted-foreground">Ranking</p>
                <p className="text-2xl font-bold">3rd in India IT</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="executive" className="w-full mb-8">
          <TabsList className="grid w-full grid-cols-5 lg:grid-cols-8 bg-background/50 border border-primary/20">
            <TabsTrigger value="executive">Executive</TabsTrigger>
            <TabsTrigger value="corporate">Corporate</TabsTrigger>
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="swot">SWOT</TabsTrigger>
            <TabsTrigger value="valuation">Valuation</TabsTrigger>
            <TabsTrigger value="recommendation">Recommendation</TabsTrigger>
          </TabsList>

          {/* Executive Summary */}
          <TabsContent value="executive" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Brain className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Executive Summary</h2>
                </div>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    HCL Technologies Limited (HCLTech) stands as a paradigm of resilience and strategic evolution within the global technology services landscape. As the third-largest IT services conglomerate in India, HCLTech commands a market capitalisation exceeding INR 4.4 trillion.
                  </p>
                  <p>
                    The company has cultivated a diversified revenue mix through its "Mode 1-2-3" strategy, which balances traditional infrastructure management with high-growth engineering services and IP-led software products. Unlike pure-play IT services peers, this diversification provides exceptional resilience.
                  </p>

                  <div className="grid md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-primary/10 rounded-lg p-4 border-l-4 border-primary">
                      <p className="text-xs text-muted-foreground mb-1">Q2 FY26 Revenue</p>
                      <p className="text-2xl font-bold text-primary">₹31,942 Cr</p>
                      <p className="text-xs text-emerald-400 mt-1">+10.7% YoY</p>
                    </div>
                    <div className="bg-secondary/10 rounded-lg p-4 border-l-4 border-secondary">
                      <p className="text-xs text-muted-foreground mb-1">AI Revenue</p>
                      <p className="text-2xl font-bold text-secondary">$100M+</p>
                      <p className="text-xs text-emerald-400 mt-1">Q2 FY26</p>
                    </div>
                    <div className="bg-cyan-500/10 rounded-lg p-4 border-l-4 border-cyan-400">
                      <p className="text-xs text-muted-foreground mb-1">HCLSoftware ARR</p>
                      <p className="text-2xl font-bold text-cyan-400">$1.06B</p>
                      <p className="text-xs text-emerald-400 mt-1">+8% YoY</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-emerald-500/10 rounded-lg border border-emerald-400/30">
                    <p className="text-emerald-300 font-semibold mb-2">✓ Key Insight</p>
                    <p className="text-sm">
                      HCLTech has transitioned from AI experimentation to tangible monetization. The company's $100M+ advanced AI revenue in Q2 FY26 (AI Force & AI Foundry platforms) validates early investments and positions it ahead of competitors still in proof-of-concept stages.
                    </p>
                  </div>

                  <div className="mt-4 p-4 bg-rose-500/10 rounded-lg border border-rose-400/30">
                    <p className="text-rose-300 font-semibold mb-2">⚠ Key Risks</p>
                    <p className="text-sm">
                      Americas dependency (65.1% of revenue), wage inflation in AI/embedded engineering, attrition at 12.6%, and operating margins at 17.5% facing pressure.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Corporate & Governance */}
          <TabsContent value="corporate" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Building2 className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Corporate History & Evolution</h2>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <p className="font-semibold text-primary mb-1">1976 - Foundation</p>
                    <p className="text-sm">Shiv Nadar & engineers founded Hindustan Computers Limited (HCL) in a Delhi barsa, aiming to produce India's first indigenous microcomputers. Hardware-centric origin instilled deep engineering DNA.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <p className="font-semibold text-primary mb-1">1991 - Software Spin-off</p>
                    <p className="text-sm">As global demand shifted from hardware to software, HCL Overseas Limited was created as a separate entity to capture software services opportunities.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <p className="font-semibold text-primary mb-1">1999 - IPO & Expansion</p>
                    <p className="text-sm">Renamed to HCL Technologies Limited. IPO was a watershed moment, funding aggressive expansion and strategic acquisitions over 25 years.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4 py-2">
                    <p className="font-semibold text-primary mb-1">2000s-2010s - RIM Pioneer</p>
                    <p className="text-sm">HCLTech pioneered the Remote Infrastructure Management (RIM) industry, becoming the bedrock of Indian IT exports and establishing global presence.</p>
                  </div>
                  <div className="border-l-4 border-emerald-400 pl-4 py-2">
                    <p className="font-semibold text-emerald-400 mb-1">2022 - Brand Transformation</p>
                    <p className="text-sm">Rebranded as "HCLTech" with tagline "Supercharging Progress" - a unified go-to-market strategy integrating services and product capabilities.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl font-bold">Leadership Team</h2>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Roshni Nadar Malhotra',
                      role: 'Chairperson',
                      icon: '👩‍💼',
                      details: 'First woman to lead a listed IT company. Strong focus on ESG and strategic pivoting. In March 2025, received 47% stake in holding company, solidifying succession plan.',
                    },
                    {
                      name: 'C Vijayakumar (CVK)',
                      role: 'CEO & Managing Director',
                      icon: '👨‍💼',
                      details: 'Joined HCL in 1994. CEO since 2016. Architect of modern growth story. Operationalized Mode 1-2-3 strategy. IBM software acquisition in 2018 was masterstroke.',
                    },
                    {
                      name: 'Shiv Walia',
                      role: 'Chief Financial Officer',
                      icon: '💼',
                      details: 'HCL veteran since 1993. Assumed CFO role September 2024. Experienced across India, Singapore, Australia, UK. Manages complex global tax & currency operations.',
                    },
                    {
                      name: 'Shiv Nadar',
                      role: 'Founder & Chairman Emeritus',
                      icon: '🏆',
                      details: 'Founder transitioning to Chairman Emeritus role. Remains strategic North Star for the group. Focuses on Shiv Nadar Foundation philanthropic efforts.',
                    },
                  ].map((leader, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ x: 4 }}
                      className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-3xl">{leader.icon}</span>
                        <div className="flex-1">
                          <p className="font-bold text-primary">{leader.name}</p>
                          <p className="text-sm text-secondary mb-2">{leader.role}</p>
                          <p className="text-sm text-muted-foreground">{leader.details}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Award className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl font-bold">Brand Value & Philosophy</h2>
                </div>
                <div className="space-y-4">
                  <div className="bg-primary/10 rounded-lg p-4">
                    <p className="font-semibold text-primary mb-2">Employees First, Customers Second (EFCS)</p>
                    <p className="text-sm text-muted-foreground">Management philosophy by former CEO Vineet Nayar that inverts traditional pyramid. Empowers frontline employees to make decisions, fostering "ideapreneurship".</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-emerald-500/10 rounded-lg p-4 border-l-4 border-emerald-400">
                      <p className="text-xs text-emerald-400 font-semibold mb-2">Brand Finance 2025</p>
                      <p className="text-lg font-bold">USD 8.9B</p>
                      <p className="text-xs text-muted-foreground">+17% growth • Fastest-growing IT brand globally • 8th most valuable IT brand worldwide</p>
                    </div>
                    <div className="bg-cyan-500/10 rounded-lg p-4 border-l-4 border-cyan-400">
                      <p className="text-xs text-cyan-400 font-semibold mb-2">Kantar BrandZ</p>
                      <p className="text-lg font-bold">USD 12.8B</p>
                      <p className="text-xs text-muted-foreground">India's top 10 most valuable brands • Pervasive influence in digital economy</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Business Model */}
          <TabsContent value="business" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Cpu className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Mode 1-2-3 Strategy</h2>
                </div>
                <p className="text-muted-foreground mb-6">HCLTech's unique business model manages technology lifecycle while ensuring sustainable revenue growth through three complementary modes:</p>

                <div className="grid md:grid-cols-3 gap-4">
                  <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-6 border border-primary/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-primary/40">Mode 1</Badge>
                      <span className="text-xs text-muted-foreground">40% Revenue</span>
                    </div>
                    <h3 className="font-bold text-primary mb-3">Core Services (Cash Cow)</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold">Focus:</span> Efficiency, Automation, Operational Excellence</p>
                      <p><span className="font-semibold">Offerings:</span> Applications, Infrastructure Services, BPO</p>
                      <p className="text-muted-foreground">Provides stable recurring revenue. Margins maximized through AIOps. Low-single-digit growth but high cash generation.</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 rounded-lg p-6 border border-emerald-400/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-emerald-500/40">Mode 2</Badge>
                      <span className="text-xs text-muted-foreground">42% Revenue</span>
                    </div>
                    <h3 className="font-bold text-emerald-400 mb-3">Next-Gen Services (Growth)</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold">Focus:</span> Experience, Agility, Growth</p>
                      <p><span className="font-semibold">Offerings:</span> Digital & Analytics, IoT, Cloud Native, Cybersecurity</p>
                      <p className="text-muted-foreground">High-growth engine. Digital revenue grew 15% YoY. CloudSmart facilitates rapid cloud migration.</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-secondary/20 to-secondary/5 rounded-lg p-6 border border-secondary/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className="bg-secondary/40">Mode 3</Badge>
                      <span className="text-xs text-muted-foreground">18% Revenue</span>
                    </div>
                    <h3 className="font-bold text-secondary mb-3">Products & Platforms (IP)</h3>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold">Focus:</span> Non-linear Revenue, IP Monetization</p>
                      <p><span className="font-semibold">Offerings:</span> HCLSoftware (BigFix, AppScan, Unica)</p>
                      <p className="text-muted-foreground">Differentiator. Non-linear growth through licensing. $1.06B ARR with 8% growth. Creates stickiness.</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h3 className="font-bold text-lg mb-4">Q2 FY26 Financial Performance</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-primary/10 rounded-lg">
                    <span className="text-sm">Services Revenue (ITBS + ERS)</span>
                    <Badge>+5.5% YoY</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-secondary/10 rounded-lg">
                    <span className="text-sm">HCLSoftware Subscription & Support</span>
                    <Badge className="bg-emerald-500/20 text-emerald-300">+8.0% YoY</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-cyan-500/10 rounded-lg">
                    <span className="text-sm">Digital Revenue (Mode 2)</span>
                    <Badge className="bg-cyan-500/20 text-cyan-300">+15% YoY</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-orange-500/10 rounded-lg">
                    <span className="text-sm">Operating Margins</span>
                    <Badge className="bg-orange-500/20 text-orange-300">17.5%</Badge>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h3 className="font-bold text-lg mb-4">Industry Context (2025)</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
                    <p className="font-semibold mb-1">🤖 The AI Pivot</p>
                    <p className="text-sm text-muted-foreground">Enterprise spending shifted toward Generative AI. Companies asking "how" not "if". HCLTech's AI-as-a-Service is critical for relevance.</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-lg">
                    <p className="font-semibold mb-1">⚙️ Engineering Renaissance</p>
                    <p className="text-sm text-muted-foreground">Hardware-software convergence (Industry 4.0). Auto transitioning to Software-Defined Vehicles. Semiconductor expansion (CHIPS Act). Benefits firms with engineering heritage like HCLTech.</p>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-lg">
                    <p className="font-semibold mb-1">🔗 Vendor Consolidation</p>
                    <p className="text-sm text-muted-foreground">High interest rates force enterprises to consolidate vendors. Benefits large integrators (HCLTech, TCS, Infosys). Challenges mid-tier niche players.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Products & Services */}
          <TabsContent value="products" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">IT & Business Services (ITBS)</h2>
                </div>
                <p className="text-muted-foreground mb-6">Foundation segment of the company, providing core infrastructure and business process services:</p>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-semibold text-primary mb-1">🌐 Infrastructure Management</p>
                    <p className="text-sm text-muted-foreground">Global leader in Remote Infrastructure Management (RIM). Manages hybrid cloud environments for Fortune 500 companies. Ensures 99.99% uptime SLAs.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-semibold text-primary mb-1">📊 Digital Process Operations</p>
                    <p className="text-sm text-muted-foreground">Unlike traditional BPO, DPO focuses on complex processes: mortgage processing, pharmacovigilance, supply chain management. Uses proprietary platforms.</p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <p className="font-semibold text-primary mb-1">🛡️ Cybersecurity</p>
                    <p className="text-sm text-muted-foreground">Offers "Fusion Centers" - integrated security operations centers (SOCs). Monitors and responds to cyber threats in real-time.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl font-bold">Engineering & R&D Services (ERS)</h2>
                </div>
                <p className="text-muted-foreground mb-6">High-growth engine leveraging global demand for engineering talent:</p>
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-400/30">
                    <p className="font-semibold text-emerald-400 mb-2">Strategic Focus Areas</p>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      <div>• Semiconductor Design & Manufacturing</div>
                      <div>• Automotive Software & SDVs</div>
                      <div>• IoT & Embedded Systems</div>
                      <div>• VLSI & Hardware Design</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">Positioned well for semiconductor and automotive software demand surge. Deep engineering DNA from hardware origins provides competitive advantage.</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Cpu className="h-6 w-6 text-cyan-400" />
                  <h2 className="text-2xl font-bold">HCLSoftware (Mode 3)</h2>
                </div>
                <div className="space-y-4">
                  <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-400/30">
                    <p className="font-semibold text-cyan-400 mb-3">Product Portfolio</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <p className="text-sm"><span className="font-bold">BigFix</span> - Enterprise security management</p>
                        <p className="text-sm"><span className="font-bold">AppScan</span> - Application security testing</p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm"><span className="font-bold">Unica</span> - Customer engagement marketing</p>
                        <p className="text-sm"><span className="font-bold">Workload Automation</span> - IT operations</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <p className="text-xs text-primary font-semibold mb-1">Annual Recurring Revenue</p>
                      <p className="text-2xl font-bold">$1.06B</p>
                    </div>
                    <div className="bg-emerald-500/10 p-4 rounded-lg">
                      <p className="text-xs text-emerald-400 font-semibold mb-1">Subscription Growth</p>
                      <p className="text-2xl font-bold">+8.0%</p>
                    </div>
                    <div className="bg-secondary/10 p-4 rounded-lg">
                      <p className="text-xs text-secondary font-semibold mb-1">Margin Profile</p>
                      <p className="text-2xl font-bold">High</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">Differentiator from peers. Non-linear revenue through licensing. Creates customer stickiness - integrated clients less likely to switch service providers.</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Brain className="h-6 w-6 text-secondary" />
                  <h2 className="text-2xl font-bold">AI Platforms (Innovation)</h2>
                </div>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-secondary/10 rounded-lg p-4 border-l-4 border-secondary">
                      <p className="font-bold text-secondary mb-2">AI Force</p>
                      <p className="text-sm text-muted-foreground">Generative AI platform for enterprises. Enables AI-as-a-Service capabilities. Core to $100M+ AI revenue.</p>
                    </div>
                    <div className="bg-secondary/10 rounded-lg p-4 border-l-4 border-secondary">
                      <p className="font-bold text-secondary mb-2">AI Foundry</p>
                      <p className="text-sm text-muted-foreground">Pre-built AI solutions and accelerators. Reduces time-to-value for client implementations. Powers monetization.</p>
                    </div>
                  </div>
                  <div className="bg-emerald-500/10 rounded-lg p-4 border border-emerald-400/30">
                    <p className="text-emerald-400 font-semibold mb-2">🚀 Milestone Achievement</p>
                    <p className="text-sm">Advanced AI revenue exceeded $100 million in Q2 FY26 alone. Transitioned from experimentation to tangible monetization. Validates early investments. Positions ahead of competitors still in PoC stage.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Financials */}
          <TabsContent value="financials" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">Key Financial Metrics</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { label: 'P/E Ratio', value: '26.0x', icon: '📊' },
                    { label: 'P/B Ratio', value: '8.2x', icon: '💰' },
                    { label: 'ROE', value: '22.5%', icon: '📈' },
                    { label: 'ROCE', value: '24.0%', icon: '🎯' },
                    { label: 'Debt/Equity', value: '0.05x', icon: '📉' },
                    { label: 'Dividend Yield', value: '1.8%', icon: '💵' },
                  ].map((metric, idx) => (
                    <motion.div key={idx} whileHover={{ y: -4 }} className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm text-muted-foreground">{metric.label}</p>
                        <span className="text-2xl">{metric.icon}</span>
                      </div>
                      <p className="text-2xl font-bold text-primary">{metric.value}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">Revenue & Growth Drivers</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 rounded-lg border-l-4 border-emerald-400">
                    <p className="font-semibold text-emerald-400 mb-2">Q2 FY26 Consolidated Revenue</p>
                    <p className="text-3xl font-bold">₹31,942 Crores</p>
                    <p className="text-sm text-muted-foreground mt-2">YoY Growth: +10.7% | Constant Currency Growth: +5.5% (Services)</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-primary/10 rounded-lg">
                      <p className="font-semibold text-primary mb-1">Services Revenue</p>
                      <p className="text-sm text-muted-foreground">ITBS + ERS grew +5.5% YoY in Constant Currency</p>
                    </div>
                    <div className="p-4 bg-secondary/10 rounded-lg">
                      <p className="font-semibold text-secondary mb-1">HCLSoftware Subscription</p>
                      <p className="text-sm text-muted-foreground">Growth indicator grew +8.0% YoY (more important than headline revenue)</p>
                    </div>
                  </div>

                  <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-400/30">
                    <p className="font-semibold text-cyan-400 mb-2">Digital Transformation</p>
                    <p className="text-sm text-muted-foreground">Digital revenue (Mode 2) growing +15% YoY, now contributes 42% of total services revenue. Fastest growing segment.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">Geographic Revenue Mix</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-rose-500/10 to-rose-500/5 rounded-lg">
                    <span className="font-semibold">Americas</span>
                    <Badge className="bg-rose-500/20 text-rose-300">65.1%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
                    <span className="font-semibold">Europe</span>
                    <Badge className="bg-primary/20">~20%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 rounded-lg">
                    <span className="font-semibold">APAC & Rest of World</span>
                    <Badge className="bg-emerald-500/20 text-emerald-300">~15%</Badge>
                  </div>
                  <div className="mt-4 p-4 bg-rose-500/10 border border-rose-400/30 rounded-lg">
                    <p className="text-rose-300 font-semibold mb-2">⚠️ Concentration Risk</p>
                    <p className="text-sm">Heavy Americas dependency (65.1%) exposes to US economic policy shifts and visa regulation changes.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">Operational Metrics</h2>
                <div className="space-y-3">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Operating Margins</span>
                      <Badge className="bg-primary/30">17.5%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Facing pressure from wage inflation in AI & embedded engineering</p>
                  </div>
                  <div className="p-4 bg-secondary/10 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Employee Attrition</span>
                      <Badge className="bg-secondary/30">12.6%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Moderated from historical levels. Reflects strong retention despite niche skill demand.</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Talent Shortage</span>
                      <Badge className="bg-emerald-500/20 text-emerald-300">AI & Embedded</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Wage inflation in niche skill sets continues to pressure margins</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* SWOT Analysis */}
          <TabsContent value="swot" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid md:grid-cols-2 gap-4">
              {/* Strengths */}
              <motion.div variants={itemVariants} className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  <h3 className="text-xl font-bold">Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Diversified Mode 1-2-3 business model',
                    'Strong AI monetization ($100M+)',
                    'Stable HCLSoftware ($1.06B ARR)',
                    'Experienced leadership team',
                    'Brand value: USD 8.9B (Brand Finance)',
                    'Deep engineering DNA',
                    'Global RIM leader (99.99% uptime)',
                    'Strong ROE (22.5%) & ROCE (24%)',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-emerald-400 flex-shrink-0">✓</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Weaknesses */}
              <motion.div variants={itemVariants} className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="h-5 w-5 text-rose-400" />
                  <h3 className="text-xl font-bold">Weaknesses</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'Americas concentration (65.1% revenue)',
                    'Wage inflation in niche skills',
                    'Operating margins at 17.5% pressure',
                    'Attrition at 12.6%',
                    'Visa regulation exposure',
                    'HCLSoftware cyclical license renewals',
                    'Legacy Systems dependency',
                    'Smaller than TCS/Infosys',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-rose-400 flex-shrink-0">⚠</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Opportunities */}
              <motion.div variants={itemVariants} className="glass rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <TrendingUp className="h-5 w-5 text-blue-400" />
                  <h3 className="text-xl font-bold">Opportunities</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'AI market expansion beyond $100M',
                    'Engineering services surge (auto, semiconductors)',
                    'HCLSoftware scaling globally',
                    'Vendor consolidation tailwinds',
                    'Cloud transformation acceleration',
                    'APAC geographic expansion',
                    'IP-led software products growth',
                    'GenAI adoption acceleration',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-blue-400 flex-shrink-0">→</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Threats */}
              <motion.div variants={itemVariants} className="glass rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="h-5 w-5 text-orange-400" />
                  <h3 className="text-xl font-bold">Threats</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    'US economic slowdown/recession',
                    'Strict visa regulations',
                    'TCS/Infosys competitive pressure',
                    'Geopolitical tensions',
                    'Interest rate hikes impact',
                    'Technology disruption',
                    'Client consolidation reversals',
                    'AI talent poaching',
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-orange-400 flex-shrink-0">•</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Valuation */}
          <TabsContent value="valuation" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Target className="h-6 w-6 text-primary" />
                  <h2 className="text-2xl font-bold">Valuation & Price Targets</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'Bear Case', value: '₹1,550', color: 'from-rose-500/20 to-rose-500/5', badge: 'rose' },
                    { label: 'Base Case', value: '₹1,850', color: 'from-primary/20 to-primary/5', badge: 'primary' },
                    { label: 'Bull Case', value: '₹1,980', color: 'from-emerald-500/20 to-emerald-500/5', badge: 'emerald' },
                  ].map((target, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -4 }}
                      className={`bg-gradient-to-br ${target.color} rounded-lg p-6 text-center`}
                    >
                      <p className="text-sm text-muted-foreground mb-2">{target.label}</p>
                      <p className="text-3xl font-bold">{target.value}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="font-semibold text-primary mb-2">Base Case to Current: +13.5%</p>
                    <p className="text-sm text-muted-foreground">Conservative estimate based on Mode 1-2-3 performance and AI revenue trajectory.</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 rounded-lg border border-emerald-400/30">
                    <p className="font-semibold text-emerald-400 mb-2">Bull Case to Current: +21.5%</p>
                    <p className="text-sm text-muted-foreground">Assumes faster AI adoption, strong engineering services growth, and multiple expansion.</p>
                  </div>
                  <div className="p-4 bg-rose-500/10 rounded-lg border border-rose-400/30">
                    <p className="font-semibold text-rose-400 mb-2">Bear Case to Current: -4.9%</p>
                    <p className="text-sm text-muted-foreground">Assumes economic slowdown, margin compression, and reduced client spending.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h3 className="font-bold text-lg mb-4">Valuation Methodology</h3>
                <div className="space-y-3">
                  <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                    <p className="font-semibold text-primary mb-1">Sum-of-the-Parts (SOTP)</p>
                    <p className="text-sm text-muted-foreground">Values each business segment independently and aggregates. Accounts for Mode 1-2-3 different growth trajectories and margin profiles.</p>
                  </div>
                  <div className="p-4 bg-secondary/10 rounded-lg border-l-4 border-secondary">
                    <p className="font-semibold text-secondary mb-1">Discounted Cash Flow (DCF)</p>
                    <p className="text-sm text-muted-foreground">Projects future cash flows based on Q2 FY26 performance, AI monetization trajectory, and management guidance. Applies appropriate discount rates.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </TabsContent>

          {/* Recommendation */}
          <TabsContent value="recommendation" className="space-y-6">
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div
                variants={itemVariants}
                className="glass rounded-xl p-8 bg-gradient-to-r from-emerald-500/10 to-primary/10 border-l-4 border-emerald-400"
              >
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="h-6 w-6 text-emerald-400" />
                  <h2 className="text-3xl font-bold">ACCUMULATE</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-muted-foreground leading-relaxed">
                      HCLTech presents a compelling accumulation opportunity for long-term investors seeking a blend of capital appreciation and consistent dividend yield. The company's unique Mode 1-2-3 strategy differentiates it from pure-play peers, providing both stability and growth.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-2">Base Case Upside</p>
                      <p className="text-3xl font-bold text-emerald-400">+13.5%</p>
                      <p className="text-xs text-muted-foreground mt-2">To ₹1,850</p>
                    </div>
                    <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-2">Bull Case Upside</p>
                      <p className="text-3xl font-bold text-primary">+21.5%</p>
                      <p className="text-xs text-muted-foreground mt-2">To ₹1,980</p>
                    </div>
                    <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground mb-2">Risk/Reward</p>
                      <p className="text-3xl font-bold text-cyan-400">Favorable</p>
                      <p className="text-xs text-muted-foreground mt-2">Asymmetric</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-lg p-4">
                      <p className="font-semibold text-emerald-400 mb-2">✓ Key Reasons for Accumulate</p>
                      <ul className="space-y-2">
                        {[
                          'AI monetization validation ($100M+ revenue)',
                          'Diversified revenue model (Mode 1-2-3)',
                          'Strong financial metrics (ROE 22.5%, ROCE 24%)',
                          'Stable HCLSoftware growth (8% YoY)',
                          'Fastest-growing IT brand globally',
                          'Favorable risk/reward setup',
                          'Experienced leadership team',
                          'Digital transformation tailwinds',
                        ].map((reason, idx) => (
                          <li key={idx} className="text-sm flex gap-2">
                            <span className="text-emerald-400">•</span>
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-orange-500/10 border border-orange-400/30 rounded-lg p-4">
                      <p className="font-semibold text-orange-400 mb-2">⚠ Key Risks to Monitor</p>
                      <ul className="space-y-2">
                        {[
                          'Americas revenue concentration (65.1%)',
                          'US economic slowdown impact',
                          'Wage inflation in niche skills',
                          'Visa regulation changes',
                          'Margin compression pressure',
                          'AI talent poaching',
                          'Competitive intensity from TCS/Infosys',
                        ].map((risk, idx) => (
                          <li key={idx} className="text-sm flex gap-2">
                            <span className="text-orange-400">•</span>
                            <span>{risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                    <p className="font-semibold text-primary mb-2">💡 Investment Horizon</p>
                    <p className="text-sm text-muted-foreground">12-24 months. Optimal for investors seeking exposure to AI-driven IT services transformation with capital appreciation and dividend yield.</p>
                  </div>

                  <div className="bg-cyan-500/10 border border-cyan-400/30 rounded-lg p-4">
                    <p className="font-semibold text-cyan-400 mb-2">📊 Portfolio Allocation</p>
                    <p className="text-sm text-muted-foreground">Suitable for growth portfolios (15-20% allocation) or core holdings (8-12% in balanced portfolios). Dollar-cost averaging recommended given market volatility.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8">
                <h3 className="font-bold text-lg mb-4">Final Thoughts</h3>
                <p className="text-muted-foreground leading-relaxed">
                  HCL Technologies stands at an inflection point. The company's proven ability to monetize advanced AI, combined with its diversified business model and strong financial fundamentals, makes it an attractive accumulation opportunity. The "Mode 1-2-3" strategy provides both stability and growth optionality, setting it apart from pure-play IT services peers. For investors seeking exposure to India's technology services transformation, HCLTech offers an compelling risk-reward proposition.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="glass rounded-xl p-8 text-center">
                <p className="text-sm text-muted-foreground mb-4">Report Date: November 28, 2025</p>
                <p className="text-xs text-muted-foreground">Data Source: HCL Technologies Limited Q2 FY26 Results & Company Filings</p>
              </motion.div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
