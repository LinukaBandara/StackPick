export type FinderProduct={slug:string;name:string;category:string;tagline:string;bestFor:string[];keyFeatures:string[];freePlan:string;pricingSummary:string;tradeoffs:string[]};
export function findProducts(products:FinderProduct[], category:string, query:string){
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean).slice(0,10);
 return products.filter(product=>(!category||product.category===category)&&terms.every(term=>[product.name,product.category,product.tagline,...product.bestFor,...product.keyFeatures].join(" ").toLowerCase().includes(term))).sort((a,b)=>a.name.localeCompare(b.name));
}
