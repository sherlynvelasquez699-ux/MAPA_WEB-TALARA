var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DEPARTAMENTO_1 = new ol.format.GeoJSON();
var features_DEPARTAMENTO_1 = format_DEPARTAMENTO_1.readFeatures(json_DEPARTAMENTO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DEPARTAMENTO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DEPARTAMENTO_1.addFeatures(features_DEPARTAMENTO_1);
var lyr_DEPARTAMENTO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DEPARTAMENTO_1, 
                style: style_DEPARTAMENTO_1,
                popuplayertitle: 'DEPARTAMENTO',
                interactive: true,
                title: '<img src="styles/legend/DEPARTAMENTO_1.png" /> DEPARTAMENTO'
            });
var format_PROVINCIA_2 = new ol.format.GeoJSON();
var features_PROVINCIA_2 = format_PROVINCIA_2.readFeatures(json_PROVINCIA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROVINCIA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROVINCIA_2.addFeatures(features_PROVINCIA_2);
var lyr_PROVINCIA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROVINCIA_2, 
                style: style_PROVINCIA_2,
                popuplayertitle: 'PROVINCIA',
                interactive: true,
                title: '<img src="styles/legend/PROVINCIA_2.png" /> PROVINCIA'
            });
var format_DISTRITO_3 = new ol.format.GeoJSON();
var features_DISTRITO_3 = format_DISTRITO_3.readFeatures(json_DISTRITO_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DISTRITO_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DISTRITO_3.addFeatures(features_DISTRITO_3);
var lyr_DISTRITO_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DISTRITO_3, 
                style: style_DISTRITO_3,
                popuplayertitle: 'DISTRITO',
                interactive: true,
    title: 'DISTRITO<br />\
    <img src="styles/legend/DISTRITO_3_0.png" /> 9876 - 16494<br />\
    <img src="styles/legend/DISTRITO_3_1.png" /> 16494 - 23984<br />\
    <img src="styles/legend/DISTRITO_3_2.png" /> 23984 - 48490<br />\
    <img src="styles/legend/DISTRITO_3_3.png" /> 48490 - 83298<br />\
    <img src="styles/legend/DISTRITO_3_4.png" /> 83298 - 113069<br />' });
var format_IIEETALARA_4 = new ol.format.GeoJSON();
var features_IIEETALARA_4 = format_IIEETALARA_4.readFeatures(json_IIEETALARA_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IIEETALARA_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IIEETALARA_4.addFeatures(features_IIEETALARA_4);
var lyr_IIEETALARA_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IIEETALARA_4, 
                style: style_IIEETALARA_4,
                popuplayertitle: 'IIEE.TALARA',
                interactive: true,
    title: 'IIEE.TALARA<br />\
    <img src="styles/legend/IIEETALARA_4_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/IIEETALARA_4_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/IIEETALARA_4_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/IIEETALARA_4_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/IIEETALARA_4_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/IIEETALARA_4_5.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/IIEETALARA_4_6.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/IIEETALARA_4_7.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/IIEETALARA_4_8.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/IIEETALARA_4_9.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/IIEETALARA_4_10.png" /> Primaria<br />\
    <img src="styles/legend/IIEETALARA_4_11.png" /> Secundaria<br />\
    <img src="styles/legend/IIEETALARA_4_12.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/IIEETALARA_4_13.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/IIEETALARA_4_14.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_DEPARTAMENTO_1.setVisible(true);lyr_PROVINCIA_2.setVisible(true);lyr_DISTRITO_3.setVisible(true);lyr_IIEETALARA_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DEPARTAMENTO_1,lyr_PROVINCIA_2,lyr_DISTRITO_3,lyr_IIEETALARA_4];
lyr_DEPARTAMENTO_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_PROVINCIA_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBRE DE PROVINCIA', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_DISTRITO_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'GOB.REGIONAL': 'GOB.REGIONAL', 'IMAGEN': 'IMAGEN', });
lyr_IIEETALARA_4.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_DEPARTAMENTO_1.set('fieldImages', {'fid': 'Hidden', 'NOMBDEP': 'TextEdit', 'COUNT': 'Hidden', 'FIRST_IDDP': 'Hidden', 'HECTARES': 'Hidden', });
lyr_PROVINCIA_2.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'TextEdit', });
lyr_DISTRITO_3.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'Hidden', 'NOMBDEP': 'Hidden', 'DCTO': 'Hidden', 'LEY': 'Hidden', 'FECHA': 'Hidden', 'NOM_CAP': 'Hidden', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'Hidden', 'GOB.REGIONAL': 'TextEdit', 'IMAGEN': 'TextEdit', });
lyr_IIEETALARA_4.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_DEPARTAMENTO_1.set('fieldLabels', {'fid': 'inline label - always visible', 'NOMBDEP': 'inline label - always visible', 'HECTARES': 'inline label - always visible', });
lyr_PROVINCIA_2.set('fieldLabels', {'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'MIN_SHAPE_': 'inline label - always visible', 'ha': 'inline label - always visible', });
lyr_DISTRITO_3.set('fieldLabels', {'fid': 'no label', 'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'inline label - always visible', 'NOMBDEP': 'header label - always visible', 'AREA_MINAM': 'inline label - always visible', 'GOB.REGIONAL': 'header label - always visible', 'IMAGEN': 'header label - always visible', });
lyr_IIEETALARA_4.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_IIEETALARA_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});