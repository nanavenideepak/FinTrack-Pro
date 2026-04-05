"use client";

import React, { useState } from 'react';
import { Menu, X, User, Calendar, CheckCircle, Plus, Upload, FileText, Info, Folder, Wallet, ChevronDown, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface NavLink {
    text: string;
    href: string;
}

interface AuthLinkBase {
    text: string;
    href: string;
    className?: string;
}

interface AuthLinkTypeLink extends AuthLinkBase {
    type: 'link';
}

interface AuthLinkTypeButtonOutline extends AuthLinkBase {
    type: 'button-outline';
}

interface AuthLinkTypeButtonPrimary extends AuthLinkBase {
    type: 'button-primary';
}

type AuthLink = AuthLinkTypeLink | AuthLinkTypeButtonOutline | AuthLinkTypeButtonPrimary;

interface NavbarData {
    logoText: string;
    navLinks: NavLink[];
    authLinks: AuthLink[];
}

interface HeroContentData {
    subheadline: string;
    headline: string;
    description: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    primaryCtaText: string;
    primaryCtaLink: string;
}

interface AppPreviewFilter {
    label: string;
    icon?: string;
    dropdown?: boolean;
}

interface AppPreviewAction {
    type: 'button-outline' | 'button-primary';
    text: string;
    icon?: string;
    href?: string;
}

interface AppPreviewHeaderControlsData {
    filters: AppPreviewFilter[];
    actions: AppPreviewAction[];
}

interface AppDataTableHeader {
    id: string;
    label: string;
    icon?: string;
}

interface AppDataTableRow {
    id?: number;
    name: string;
    assignee: string[];
    status: string;
    dueDate: string;
    project: string;
    statusColor: string;
}

interface AppDataTableData {
    headers: AppDataTableHeader[];
    data: AppDataTableRow[];
}

interface AppPreviewData {
    headerControls: AppPreviewHeaderControlsData;
    appDataTable: AppDataTableData;
}

export interface HeroSectionComponentData {
    navbar: NavbarData;
    heroContent: HeroContentData;
    appPreview: AppPreviewData;
}

const AbstractBackground: React.FC = () => {
   return (
    <div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/20 opacity-50 z-0"></div>
        <div className="absolute bottom-0 right-0 w-3/4 h-3/4 bg-primary/10 transform origin-bottom-right rotate-12 translate-y-1/3 -translate-x-1/4 opacity-90 z-0"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-primary/20 opacity-80 z-0"></div>
        <div className="absolute top-0 left-0 w-1/2 h-full bg-primary/5 transform -skew-y-6 origin-top-left -translate-y-1/4 opacity-30 z-0"></div>
    </div>
   );
};

interface NavbarProps {
    logoText: string;
    navLinks: NavLink[];
    authLinks: AuthLink[];
    onMenuOpen: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ logoText, navLinks, authLinks, onMenuOpen }) => {
     const renderLogo = () => (
        <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Wallet className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">{logoText}</span>
        </div>
    );

    const renderDesktopNavLinks = (links: NavLink[]) => (
        <ul className="hidden lg:flex items-center space-x-6">
            {links.map((link, index) => (
                <li key={index}>
                    <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors font-medium">
                        {link.text}
                    </a>
                </li>
            ))}
        </ul>
    );

    const renderDesktopAuthLinks = (links: AuthLink[]) => (
         <div className="hidden lg:flex items-center space-x-4">
            {links.map((link, index) => {
                if (link.type === 'link') {
                    return (
                        <Link key={index} to={link.href} className={`text-muted-foreground hover:text-primary transition-colors font-medium ${link.className || ''}`}>
                            {link.text}
                        </Link>
                    );
                } else if (link.type === 'button-outline') {
                     return (
                         <Link key={index} to={link.href} className={`px-4 py-2 border border-border rounded-md text-foreground hover:bg-muted font-medium transition-colors ${link.className || ''}`}>
                            {link.text}
                         </Link>
                     );
                } else if (link.type === 'button-primary') {
                    return (
                         <Link key={index} to={link.href} className={`px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-semibold transition-colors ${link.className || ''}`}>
                            {link.text}
                         </Link>
                    );
                }
                return null;
            })}
         </div>
    );

    return (
      <nav className="mb-4 bg-card rounded-xl relative z-10 max-w-6xl mx-auto flex items-center justify-between py-4 px-8 shadow-sm lg:px-12 lg:py-4">
          {renderLogo()}
          <div className="flex items-center space-x-6 text-sm">
              {renderDesktopNavLinks(navLinks)}
              {renderDesktopAuthLinks(authLinks)}
          </div>
          <button
              className="lg:hidden text-muted-foreground hover:text-primary focus:outline-none"
              onClick={onMenuOpen}
              aria-label="Open mobile menu"
          >
               <Menu className="w-6 h-6" />
          </button>
      </nav>
    );
};

interface MobileMenuProps {
    navLinks: NavLink[];
    authLinks: AuthLink[];
    logoText: string;
    isOpen: boolean;
    onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ navLinks, authLinks, logoText, isOpen, onClose }) => {
    const renderLogo = () => (
        <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Wallet className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">{logoText}</span>
        </div>
    );

    const renderMobileNavLinks = (links: NavLink[]) => (
         <div className="flex flex-col space-y-4 mt-8">
             {links.map((link, index) => (
                 <a key={index} href={link.href} className="text-foreground text-lg font-medium hover:text-primary" onClick={onClose}>
                     {link.text}
                 </a>
             ))}
         </div>
    );

     const renderMobileAuthLinks = (links: AuthLink[]) => (
         <div className="flex flex-col space-y-4 mt-8 pt-6 border-t border-border">
            {links.map((link, index) => {
                if (link.type === 'link') {
                    return (
                         <Link key={index} to={link.href} className={`text-muted-foreground hover:text-primary text-lg ${link.className || ''}`} onClick={onClose}>
                            {link.text}
                        </Link>
                    );
                } else if (link.type === 'button-outline') {
                     return (
                         <Link key={index} to={link.href} className={`px-4 py-3 border border-border rounded-md text-foreground hover:bg-muted text-lg font-semibold text-center ${link.className || ''}`} onClick={onClose}>
                            {link.text}
                         </Link>
                     );
                } else if (link.type === 'button-primary') {
                    return (
                         <Link key={index} to={link.href} className={`px-4 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 font-semibold text-lg text-center ${link.className || ''}`} onClick={onClose}>
                            {link.text}
                         </Link>
                    );
                }
                return null;
            })}
         </div>
    );

    return (
        <div className={`
            fixed inset-0 z-50 bg-background transition-transform duration-300 ease-in-out
            ${isOpen ? 'translate-x-0' : 'translate-x-full'}
            lg:hidden overflow-y-auto p-8
        `}>
            <div className="flex items-center justify-between mb-8">
                 {renderLogo()}
                 <button
                     className="text-muted-foreground hover:text-primary focus:outline-none"
                     onClick={onClose}
                     aria-label="Close mobile menu"
                 >
                     <X className="w-6 h-6" />
                 </button>
            </div>
            {renderMobileNavLinks(navLinks)}
            {renderMobileAuthLinks(authLinks)}
        </div>
    );
};

interface HeroContentProps extends HeroContentData {}

const HeroContent: React.FC<HeroContentProps> = ({
    subheadline = '',
    headline = '',
    description = '',
    primaryCtaText = '',
    primaryCtaLink = '#',
    secondaryCtaText = '',
    secondaryCtaLink = '#',
}) => {
    return (
        <div className="flex flex-col lg:flex-row items-center lg:items-start text-center lg:text-left p-8 lg:px-12 lg:pt-8 lg:pb-16 bg-card">
            <div className="lg:w-3/5 pr-0 lg:pr-16">
                 {subheadline && <p className="text-sm text-primary font-semibold tracking-wide uppercase mb-4">{subheadline}</p>}
                <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6 leading-tight tracking-tight">
                    {headline}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                    {description}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-8">
                    {secondaryCtaText && (
                        <a href={secondaryCtaLink} className="w-full sm:w-auto px-6 py-3 border border-border rounded-full text-foreground font-semibold hover:bg-muted text-sm transition-colors text-center">
                            {secondaryCtaText}
                        </a>
                    )}
                    {primaryCtaText && (
                        <Link to={primaryCtaLink} className="w-full sm:w-auto px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 text-sm transition-colors text-center">
                            {primaryCtaText}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
};

const AppPreviewHeaderControls: React.FC<AppPreviewHeaderControlsData> = ({ filters, actions }) => {
      const renderIcon = (iconType?: string) => {
        switch (iconType) {
            case 'user': return <User className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'calendar': return <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'check-circle': return <CheckCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />;
            case 'plus': return <Plus className="w-3.5 h-3.5 mr-1.5" />;
            case 'upload': return <Upload className="w-3.5 h-3.5 mr-1.5" />;
            case 'download': return <Download className="w-3.5 h-3.5 mr-1.5" />;
            case 'document': return <FileText className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'info': return <Info className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'folder': return <Folder className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            default: return null;
        }
     };

     return (
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between text-muted-foreground text-xs space-y-3 md:space-y-0 w-full">
            <div className="flex flex-wrap items-center gap-2">
                 <span className="hidden md:inline-block font-medium">Filter by:</span>
                {filters.map((filter, idx) => (
                    <button key={idx} className="flex items-center px-2.5 py-1.5 border border-border rounded-md hover:bg-muted transition-colors font-medium text-foreground">
                        {renderIcon(filter.icon)}
                        <span>{filter.label}</span>
                        {filter.dropdown && <ChevronDown className="w-3.5 h-3.5 ml-1.5 opacity-60" />}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-2 mt-2 md:mt-0">
                 {actions.map((action, idx) => {
                     let classes = "flex items-center px-3 py-1.5 rounded-md text-xs font-semibold transition-colors";
                     if (action.type === 'button-outline') {
                         classes += " border border-border text-foreground hover:bg-muted";
                     } else if (action.type === 'button-primary') {
                         classes += " bg-primary text-primary-foreground hover:bg-primary/90";
                     }
                     return (
                        <button key={idx} className={classes}>
                            {renderIcon(action.icon)}
                            {action.text}
                        </button>
                     );
                 })}
            </div>
        </div>
     );
};

const AppDataTable: React.FC<AppDataTableData> = ({ headers, data }) => {
     const renderHeaderIcon = (iconType?: string) => {
        switch (iconType) {
            case 'user': return <User className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'calendar': return <Calendar className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'document': return <FileText className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'info': return <Info className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            case 'folder': return <Folder className="w-3.5 h-3.5 mr-1.5 opacity-70" />;
            default: return null;
        }
     };

    return (
        <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
            <div className="grid grid-cols-[1.8fr_1.2fr_0.8fr_1fr_1.2fr] gap-4 text-xs font-semibold text-muted-foreground px-4 py-3 border-b border-border bg-muted/40">
                 {headers.map(header => (
                     <div key={header.id} className="flex items-center">
                         {renderHeaderIcon(header.icon)}
                         {header.label}
                     </div>
                 ))}
            </div>
            {data.map((row, index) => (
                <div key={row.id || index} className={`grid grid-cols-[1.8fr_1.2fr_0.8fr_1fr_1.2fr] gap-4 text-sm text-foreground px-4 py-3 items-center hover:bg-muted/50 transition-colors ${index < data.length - 1 ? 'border-b border-border' : ''}`}>
                    <div className="flex items-center font-medium">
                        <span className={cn("inline-block w-2.5 h-2.5 rounded-full mr-2.5", 
                            row.statusColor === 'emerald' ? 'bg-emerald-500' :
                            row.statusColor === 'rose' ? 'bg-rose-500' : 
                            'bg-primary'
                        )}></span>
                        {row.name}
                    </div>
                    <div className="text-muted-foreground">
                         {row.assignee.join(', ')}
                    </div>
                    <div>
                        <span className={cn("inline-flex px-2 py-0.5 rounded-full text-xs font-medium tracking-tight",
                            row.statusColor === 'emerald' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' :
                            row.statusColor === 'rose' ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400' : 
                            'bg-primary/15 text-primary'
                        )}>
                            {row.status}
                        </span>
                    </div>
                    <div className="text-muted-foreground tabular-nums">
                        {row.dueDate}
                    </div>
                    <div className="font-medium text-right pr-4 tabular-nums">
                         {row.project}
                    </div>
                </div>
            ))}
        </div>
    );
};

const AppPreviewSection: React.FC<AppPreviewData> = ({ headerControls, appDataTable }) => {
    return (
        <div className="relative z-20 px-4 md:px-8 lg:px-12 pb-8 bg-card rounded-b-xl border-t border-border">
            <div className="pt-6 mb-6">
                 <AppPreviewHeaderControls
                     filters={headerControls.filters}
                     actions={headerControls.actions}
                 />
            </div>
            <AppDataTable
                 headers={appDataTable.headers}
                 data={appDataTable.data}
            />
        </div>
    );
};

interface HeroSectionProps {
    data: HeroSectionComponentData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { navbar, heroContent, appPreview } = data;

    return (
      <div className="relative min-h-screen bg-background overflow-hidden font-sans pt-6 px-4 md:px-6">
          <AbstractBackground />
          <Navbar {...navbar} onMenuOpen={() => setIsMobileMenuOpen(true)} />
          <div className="relative z-10 max-w-6xl mx-auto rounded-xl shadow-xl overflow-hidden ring-1 ring-border">
              <HeroContent {...heroContent} />
              <AppPreviewSection {...appPreview} />
          </div>
          <MobileMenu
             navLinks={navbar.navLinks}
             authLinks={navbar.authLinks}
             logoText={navbar.logoText}
             isOpen={isMobileMenuOpen}
             onClose={() => setIsMobileMenuOpen(false)}
          />
      </div>
    );
};

export default HeroSection;
