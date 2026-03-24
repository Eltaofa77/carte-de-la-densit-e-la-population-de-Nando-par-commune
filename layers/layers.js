var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_FATAHOABDOULSAWADOGO_1 = new ol.format.GeoJSON();
var features_FATAHOABDOULSAWADOGO_1 = format_FATAHOABDOULSAWADOGO_1.readFeatures(json_FATAHOABDOULSAWADOGO_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FATAHOABDOULSAWADOGO_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FATAHOABDOULSAWADOGO_1.addFeatures(features_FATAHOABDOULSAWADOGO_1);
var lyr_FATAHOABDOULSAWADOGO_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FATAHOABDOULSAWADOGO_1, 
                style: style_FATAHOABDOULSAWADOGO_1,
                popuplayertitle: 'FATAHO ABDOUL SAWADOGO',
                interactive: true,
    title: 'FATAHO ABDOUL SAWADOGO<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_0.png" /> 23 - 81<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_1.png" /> 81 - 139<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_2.png" /> 139 - 197<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_3.png" /> 197 - 254<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_4.png" /> 254 - 312<br />\
    <img src="styles/legend/FATAHOABDOULSAWADOGO_1_5.png" /> 312 - 370<br />' });

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_FATAHOABDOULSAWADOGO_1.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_FATAHOABDOULSAWADOGO_1];
lyr_FATAHOABDOULSAWADOGO_1.set('fieldAliases', {'Nom': 'Nom', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'pop nando': 'pop nando', 'sup km²': 'sup km²', 'DENSITE': 'DENSITE', });
lyr_FATAHOABDOULSAWADOGO_1.set('fieldImages', {'Nom': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'pop nando': 'Range', 'sup km²': 'Range', 'DENSITE': 'Range', });
lyr_FATAHOABDOULSAWADOGO_1.set('fieldLabels', {'Nom': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'pop nando': 'no label', 'sup km²': 'no label', 'DENSITE': 'no label', });
lyr_FATAHOABDOULSAWADOGO_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});