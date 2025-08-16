import{B as v,J as k,n as p,cn as N}from"./-mzJGDXG.js";var d={kind:"Document",definitions:[{kind:"OperationDefinition",operation:"query",name:{kind:"Name",value:"favoriteProductsList"},variableDefinitions:[{kind:"VariableDefinition",variable:{kind:"Variable",name:{kind:"Name",value:"limit"}},type:{kind:"NonNullType",type:{kind:"NamedType",name:{kind:"Name",value:"Int"}}},directives:[]},{kind:"VariableDefinition",variable:{kind:"Variable",name:{kind:"Name",value:"offset"}},type:{kind:"NonNullType",type:{kind:"NamedType",name:{kind:"Name",value:"Int"}}},directives:[]}],directives:[],selectionSet:{kind:"SelectionSet",selections:[{kind:"Field",name:{kind:"Name",value:"favoritesList"},arguments:[{kind:"Argument",name:{kind:"Name",value:"limit"},value:{kind:"Variable",name:{kind:"Name",value:"limit"}}},{kind:"Argument",name:{kind:"Name",value:"offset"},value:{kind:"Variable",name:{kind:"Name",value:"offset"}}}],directives:[],selectionSet:{kind:"SelectionSet",selections:[{kind:"InlineFragment",typeCondition:{kind:"NamedType",name:{kind:"Name",value:"FavoriteList"}},directives:[],selectionSet:{kind:"SelectionSet",selections:[{kind:"Field",name:{kind:"Name",value:"items"},arguments:[],directives:[],selectionSet:{kind:"SelectionSet",selections:[{kind:"Field",name:{kind:"Name",value:"product"},arguments:[],directives:[],selectionSet:{kind:"SelectionSet",selections:[{kind:"Field",name:{kind:"Name",value:"color"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"price"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"basePrice"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"colorSelectorAssetUrl"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"label"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"productType"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"productUrl"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"sku"},arguments:[],directives:[]},{kind:"Field",name:{kind:"Name",value:"styleName"},arguments:[],directives:[]}]}}]}}]}}]}}]}}],loc:{start:0,end:373}};d.loc.source={body:`query favoriteProductsList($limit: Int!, $offset: Int!) {
  favoritesList(limit: $limit, offset: $offset) {
    ... on FavoriteList {
      items {
        product {
          color
          price
          basePrice
          colorSelectorAssetUrl
          label
          productType
          productUrl
          sku
          styleName
        }
      }
    }
  }
}
`,name:"GraphQL request",locationOffset:{line:1,column:1}};function o(e,i){if(e.kind==="FragmentSpread")i.add(e.name.value);else if(e.kind==="VariableDefinition"){var n=e.type;n.kind==="NamedType"&&i.add(n.name.value)}e.selectionSet&&e.selectionSet.selections.forEach(function(t){o(t,i)}),e.variableDefinitions&&e.variableDefinitions.forEach(function(t){o(t,i)}),e.definitions&&e.definitions.forEach(function(t){o(t,i)})}var u={};(function(){d.definitions.forEach(function(i){if(i.name){var n=new Set;o(i,n),u[i.name.value]=n}})})();function m(e,i){for(var n=0;n<e.definitions.length;n++){var t=e.definitions[n];if(t.name&&t.name.value==i)return t}}function S(e,i){var n={kind:e.kind,definitions:[m(e,i)]};e.hasOwnProperty("loc")&&(n.loc=e.loc);var t=u[i]||new Set,s=new Set,a=new Set;for(t.forEach(function(r){a.add(r)});a.size>0;){var c=a;a=new Set,c.forEach(function(r){if(!s.has(r)){s.add(r);var l=u[r]||new Set;l.forEach(function(f){a.add(f)})}})}return s.forEach(function(r){var l=m(e,r);l&&n.definitions.push(l)}),n}S(d,"favoriteProductsList");const y={limit:20,offset:0};function g(e={},i={}){const n=v(),t=k(()=>({...y,...e})),s=p(()=>`use-fetch-favorite-products-list-${t.value.limit}-${t.value.offset}`);return N(s,()=>n.query({query:d,variables:t.value,fetchPolicy:"no-cache"}),{...i,server:!1,default:()=>[],transform:({data:a})=>a.favoritesList.items.map(c=>c.product)})}export{g as u};
