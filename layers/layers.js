var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Commune_de_Ouaga_metric_1 = new ol.format.GeoJSON();
var features_Commune_de_Ouaga_metric_1 = format_Commune_de_Ouaga_metric_1.readFeatures(json_Commune_de_Ouaga_metric_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Commune_de_Ouaga_metric_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Commune_de_Ouaga_metric_1.addFeatures(features_Commune_de_Ouaga_metric_1);
var lyr_Commune_de_Ouaga_metric_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Commune_de_Ouaga_metric_1, 
                style: style_Commune_de_Ouaga_metric_1,
                popuplayertitle: 'Commune_de_Ouaga_metric',
                interactive: true,
                title: '<img src="styles/legend/Commune_de_Ouaga_metric_1.png" /> Commune_de_Ouaga_metric'
            });
var format_Depot_sauvage_2026_metre_2 = new ol.format.GeoJSON();
var features_Depot_sauvage_2026_metre_2 = format_Depot_sauvage_2026_metre_2.readFeatures(json_Depot_sauvage_2026_metre_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Depot_sauvage_2026_metre_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Depot_sauvage_2026_metre_2.addFeatures(features_Depot_sauvage_2026_metre_2);
var lyr_Depot_sauvage_2026_metre_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Depot_sauvage_2026_metre_2, 
                style: style_Depot_sauvage_2026_metre_2,
                popuplayertitle: 'Depot_sauvage_2026_metre',
                interactive: true,
    title: 'Depot_sauvage_2026_metre<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_0.png" /> 48 - 2000<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_1.png" /> 2000 - 4000<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_2.png" /> 4000 - 6000<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_3.png" /> 6000 - 8000<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_4.png" /> 8000 - 10000<br />\
    <img src="styles/legend/Depot_sauvage_2026_metre_2_5.png" /> 10000 - 11563<br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_Commune_de_Ouaga_metric_1.setVisible(true);lyr_Depot_sauvage_2026_metre_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Commune_de_Ouaga_metric_1,lyr_Depot_sauvage_2026_metre_2];
lyr_Commune_de_Ouaga_metric_1.set('fieldAliases', {'adm3_name': 'adm3_name', 'adm3_name1': 'adm3_name1', 'adm3_name2': 'adm3_name2', 'adm3_name3': 'adm3_name3', 'adm3_pcode': 'adm3_pcode', 'adm2_name': 'adm2_name', 'adm2_name1': 'adm2_name1', 'adm2_name2': 'adm2_name2', 'adm2_name3': 'adm2_name3', 'adm2_pcode': 'adm2_pcode', 'adm1_name': 'adm1_name', 'adm1_name1': 'adm1_name1', 'adm1_name2': 'adm1_name2', 'adm1_name3': 'adm1_name3', 'adm1_pcode': 'adm1_pcode', 'adm0_name': 'adm0_name', 'adm0_name1': 'adm0_name1', 'adm0_name2': 'adm0_name2', 'adm0_name3': 'adm0_name3', 'adm0_pcode': 'adm0_pcode', 'valid_on': 'valid_on', 'valid_to': 'valid_to', 'area_sqkm': 'area_sqkm', 'version': 'version', 'lang': 'lang', 'lang1': 'lang1', 'lang2': 'lang2', 'lang3': 'lang3', 'adm3_ref_n': 'adm3_ref_n', 'center_lat': 'center_lat', 'center_lon': 'center_lon', 'adm3_pco_1': 'adm3_pco_1', 'adm3_name_': 'adm3_name_', 'layer': 'layer', 'path': 'path', });
lyr_Depot_sauvage_2026_metre_2.set('fieldAliases', {'id_site': 'id_site', 'arrondisse': 'arrondisse', 'site': 'site', 'Y_dms': 'Y_dms', 'X_dms': 'X_dms', 'quantite_d': 'quantite_d', 'moyens_log': 'moyens_log', 'gasoil_lit': 'gasoil_lit', 'delai_exec': 'delai_exec', 'latitude_d': 'latitude_d', 'longitude_': 'longitude_', 'Somme': 'Somme', 'Percent': 'Percent', });
lyr_Commune_de_Ouaga_metric_1.set('fieldImages', {'adm3_name': 'TextEdit', 'adm3_name1': 'TextEdit', 'adm3_name2': 'TextEdit', 'adm3_name3': 'TextEdit', 'adm3_pcode': 'TextEdit', 'adm2_name': 'TextEdit', 'adm2_name1': 'TextEdit', 'adm2_name2': 'TextEdit', 'adm2_name3': 'TextEdit', 'adm2_pcode': 'TextEdit', 'adm1_name': 'TextEdit', 'adm1_name1': 'TextEdit', 'adm1_name2': 'TextEdit', 'adm1_name3': 'TextEdit', 'adm1_pcode': 'TextEdit', 'adm0_name': 'TextEdit', 'adm0_name1': 'TextEdit', 'adm0_name2': 'TextEdit', 'adm0_name3': 'TextEdit', 'adm0_pcode': 'TextEdit', 'valid_on': 'DateTime', 'valid_to': 'DateTime', 'area_sqkm': 'TextEdit', 'version': 'TextEdit', 'lang': 'TextEdit', 'lang1': 'TextEdit', 'lang2': 'TextEdit', 'lang3': 'TextEdit', 'adm3_ref_n': 'TextEdit', 'center_lat': 'TextEdit', 'center_lon': 'TextEdit', 'adm3_pco_1': 'TextEdit', 'adm3_name_': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Depot_sauvage_2026_metre_2.set('fieldImages', {'id_site': 'TextEdit', 'arrondisse': 'TextEdit', 'site': 'TextEdit', 'Y_dms': 'TextEdit', 'X_dms': 'TextEdit', 'quantite_d': 'TextEdit', 'moyens_log': 'TextEdit', 'gasoil_lit': 'TextEdit', 'delai_exec': 'TextEdit', 'latitude_d': 'TextEdit', 'longitude_': 'TextEdit', 'Somme': 'TextEdit', 'Percent': 'TextEdit', });
lyr_Commune_de_Ouaga_metric_1.set('fieldLabels', {'adm3_name': 'inline label - always visible', 'adm3_name1': 'inline label - always visible', 'adm3_name2': 'inline label - always visible', 'adm3_name3': 'inline label - always visible', 'adm3_pcode': 'no label', 'adm2_name': 'no label', 'adm2_name1': 'no label', 'adm2_name2': 'no label', 'adm2_name3': 'no label', 'adm2_pcode': 'no label', 'adm1_name': 'no label', 'adm1_name1': 'no label', 'adm1_name2': 'no label', 'adm1_name3': 'no label', 'adm1_pcode': 'no label', 'adm0_name': 'no label', 'adm0_name1': 'no label', 'adm0_name2': 'no label', 'adm0_name3': 'no label', 'adm0_pcode': 'no label', 'valid_on': 'no label', 'valid_to': 'no label', 'area_sqkm': 'inline label - always visible', 'version': 'no label', 'lang': 'no label', 'lang1': 'no label', 'lang2': 'no label', 'lang3': 'no label', 'adm3_ref_n': 'no label', 'center_lat': 'no label', 'center_lon': 'no label', 'adm3_pco_1': 'no label', 'adm3_name_': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Depot_sauvage_2026_metre_2.set('fieldLabels', {'id_site': 'inline label - always visible', 'arrondisse': 'inline label - always visible', 'site': 'inline label - always visible', 'Y_dms': 'inline label - always visible', 'X_dms': 'inline label - always visible', 'quantite_d': 'inline label - always visible', 'moyens_log': 'inline label - always visible', 'gasoil_lit': 'inline label - always visible', 'delai_exec': 'inline label - always visible', 'latitude_d': 'inline label - always visible', 'longitude_': 'inline label - always visible', 'Somme': 'inline label - always visible', 'Percent': 'inline label - always visible', });
lyr_Depot_sauvage_2026_metre_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});